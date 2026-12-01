import type { NextRequest } from "next/server";
import { ceoChangePasswordSchema } from "@/lib/validators";
import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { recordAuditLog } from "@/lib/security/audit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  CeoAuthError,
  constantTimeMatch,
  resolveCeoContext,
} from "@/lib/auth/ceo";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`ceo-pw:${ip}`, 8, 15 * 60_000);
  if (!rl.allowed) {
    return apiError("RATE_LIMITED", "Too many password update attempts.", 429);
  }

  try {
    const ceo = await resolveCeoContext({ allowPendingPasswordChange: true });

    const body = await request.json().catch(() => null);
    const parsed = ceoChangePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        "VALIDATION_ERROR",
        "Password does not meet complexity requirements.",
        400,
        parsed.error.flatten(),
      );
    }

    const bootstrapPw = process.env.CEO_BOOTSTRAP_PASSWORD?.trim();
    if (bootstrapPw && constantTimeMatch(parsed.data.newPassword, bootstrapPw)) {
      return apiError(
        "PASSWORD_REUSE_FORBIDDEN",
        "Permanent password must differ from the bootstrap password.",
        400,
      );
    }

    const admin = createSupabaseAdminClient();
    const { error: updateErr } = await admin.auth.admin.updateUserById(
      ceo.userId,
      {
        password: parsed.data.newPassword,
        user_metadata: {
          full_name: ceo.fullName,
          must_change_password: false,
          password_changed_at: new Date().toISOString(),
        },
      },
    );

    if (updateErr) {
      return apiError(
        "PASSWORD_UPDATE_FAILED",
        updateErr.message || "Could not update permanent password.",
        500,
      );
    }

    await admin.from("platform_settings").upsert(
      {
        key: "ceo_bootstrap_state",
        value_json: {
          initialized: true,
          disabled: true,
          initializedAt: new Date().toISOString(),
          ceoUserId: ceo.userId,
        },
        description: "Tracks permanent disablement of one-time CEO bootstrap.",
        updated_by: ceo.userId,
      },
      { onConflict: "key" },
    );

    await recordAuditLog({
      organizationId: null,
      actorUserId: ceo.userId,
      actorRole: "super_admin",
      action: "ceo.permanent_password_set",
      entityType: "platform_admin",
      entityId: ceo.userId,
      ipAddress: ip,
    });

    return apiSuccess({ updated: true });
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError("INTERNAL_ERROR", "Unexpected error updating password.", 500);
  }
}
