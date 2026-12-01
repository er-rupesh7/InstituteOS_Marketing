import type { NextRequest } from "next/server";
import { ceoBootstrapSchema } from "@/lib/validators";
import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { recordAuditLog } from "@/lib/security/audit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  CeoAuthError,
  constantTimeMatch,
  getCeoBootstrapStatus,
} from "@/lib/auth/ceo";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`ceo-bootstrap:${ip}`, 5, 15 * 60_000);
  if (!rl.allowed) {
    return apiError(
      "RATE_LIMITED",
      "Too many bootstrap attempts. Please wait 15 minutes before retrying.",
      429,
    );
  }

  let status;
  try {
    status = await getCeoBootstrapStatus();
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError(
      "CEO_BOOTSTRAP_STATUS_FAILED",
      "Database error verifying CEO bootstrap state.",
      503,
    );
  }

  if (!status.supabaseReady) {
    return apiError(
      "SUPABASE_NOT_CONFIGURED",
      "Supabase environment variables must be configured before CEO bootstrap.",
      503,
    );
  }

  if (status.initialized) {
    await recordAuditLog({
      organizationId: null,
      actorUserId: null,
      actorRole: "anonymous",
      action: "ceo.bootstrap_rejected_already_initialized",
      entityType: "platform_admin",
      entityId: "bootstrap",
      ipAddress: ip,
    });
    return apiError(
      "BOOTSTRAP_DISABLED",
      "One-time CEO bootstrap has already been completed and is permanently disabled.",
      403,
    );
  }

  const expectedBootstrap = process.env.CEO_BOOTSTRAP_PASSWORD?.trim();
  if (!expectedBootstrap) {
    return apiError(
      "BOOTSTRAP_NOT_CONFIGURED",
      "CEO_BOOTSTRAP_PASSWORD is not configured on the server.",
      503,
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = ceoBootstrapSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(
      "VALIDATION_ERROR",
      "Please check your CEO setup details and password requirements.",
      400,
      parsed.error.flatten(),
    );
  }

  const { email, fullName, bootstrapPassword, permanentPassword } = parsed.data;

  if (!constantTimeMatch(bootstrapPassword, expectedBootstrap)) {
    await recordAuditLog({
      organizationId: null,
      actorUserId: null,
      actorRole: "anonymous",
      action: "ceo.bootstrap_invalid_token",
      entityType: "platform_admin",
      entityId: email.toLowerCase(),
      ipAddress: ip,
    });
    return apiError("INVALID_BOOTSTRAP_PASSWORD", "Invalid bootstrap password.", 401);
  }

  if (constantTimeMatch(permanentPassword, expectedBootstrap)) {
    return apiError(
      "PASSWORD_REUSE_FORBIDDEN",
      "Your permanent CEO password must be different from the temporary bootstrap password.",
      400,
    );
  }

  const admin = createSupabaseAdminClient();
  const normalizedEmail = email.toLowerCase();

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email: normalizedEmail,
    password: permanentPassword,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      platform_role: "ceo",
      must_change_password: false,
      password_initialized_at: new Date().toISOString(),
    },
  });

  if (createErr || !created.user) {
    return apiError(
      "CEO_CREATE_FAILED",
      createErr?.message ?? "Failed to create permanent CEO account.",
      400,
    );
  }

  const userId = created.user.id;

  const { error: profileErr } = await admin.from("profiles").upsert({
    id: userId,
    full_name: fullName,
    email: normalizedEmail,
    preferred_locale: "en",
  });

  if (profileErr) {
    await admin.auth.admin.deleteUser(userId);
    return apiError("PROFILE_CREATE_FAILED", "Failed to initialize CEO profile.", 500);
  }

  const { error: adminInsertErr } = await admin.from("platform_admins").insert({
    user_id: userId,
    email: normalizedEmail,
    is_active: true,
  });

  if (adminInsertErr) {
    await admin.auth.admin.deleteUser(userId);
    return apiError(
      "PLATFORM_ADMIN_CREATE_FAILED",
      "Failed to register CEO in platform_admins.",
      500,
    );
  }

  // Permanently disable one-time bootstrap
  const { error: settingsUpsertErr } = await admin
    .from("platform_settings")
    .upsert(
      {
        key: "ceo_bootstrap_state",
        value_json: {
          initialized: true,
          disabled: true,
          initializedAt: new Date().toISOString(),
          ceoUserId: userId,
        },
        description: "Tracks permanent disablement of one-time CEO bootstrap.",
        updated_by: userId,
      },
      { onConflict: "key" },
    );

  if (settingsUpsertErr) {
    await admin.auth.admin.deleteUser(userId);
    return apiError(
      "BOOTSTRAP_STATE_PERSIST_FAILED",
      "Failed to persist CEO bootstrap lock state. Bootstrap aborted and rolled back.",
      500,
    );
  }

  // Establish Supabase Auth session cookie
  const serverSupabase = await createSupabaseServerClient();
  const { error: signInErr } = await serverSupabase.auth.signInWithPassword({
    email: normalizedEmail,
    password: permanentPassword,
  });

  await recordAuditLog({
    organizationId: null,
    actorUserId: userId,
    actorRole: "super_admin",
    action: "ceo.bootstrap_completed",
    entityType: "platform_admin",
    entityId: userId,
    after: {
      email: normalizedEmail,
      bootstrapDisabled: true,
      sessionEstablished: !signInErr,
    },
    ipAddress: ip,
  });

  return apiSuccess(
    {
      initialized: true,
      bootstrapDisabled: true,
      signedIn: !signInErr,
      email: normalizedEmail,
    },
    201,
  );
}
