import type { NextRequest } from "next/server";
import { z } from "zod";
import { inviteDirectorSchema } from "@/lib/validators";
import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import { CeoAuthError, resolveCeoContext } from "@/lib/auth/ceo";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { recordAuditLog } from "@/lib/security/audit";
import { inviteInstituteDirector } from "@/lib/ceo/directors";

const patchDirectorSchema = z.object({
  membershipId: z.string().uuid(),
  status: z.enum(["active", "invited", "suspended"]),
});

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  try {
    const ceo = await resolveCeoContext();
    const rl = checkRateLimit(`ceo-directors:${ceo.userId}`, 30, 15 * 60_000);
    if (!rl.allowed) {
      return apiError("RATE_LIMITED", "Rate limit exceeded.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = inviteDirectorSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        "VALIDATION_ERROR",
        "Invalid director invitation payload.",
        400,
        parsed.error.flatten(),
      );
    }

    const admin = createSupabaseAdminClient();
    const { data: org } = await admin
      .from("organizations")
      .select("id")
      .eq("id", parsed.data.organizationId)
      .maybeSingle();

    if (!org) {
      return apiError("ORG_NOT_FOUND", "Target institute not found.", 404);
    }

    const result = await inviteInstituteDirector({
      organizationId: parsed.data.organizationId,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone || undefined,
      actorUserId: ceo.userId,
      ipAddress: ip,
    });

    return apiSuccess({ directorInvite: result }, 201);
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError(
      "INTERNAL_ERROR",
      err instanceof Error ? err.message : "Failed to invite director.",
      500,
    );
  }
}

export async function PATCH(request: NextRequest) {
  const ip = getClientIp(request);
  try {
    const ceo = await resolveCeoContext();
    const body = await request.json().catch(() => null);
    const parsed = patchDirectorSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("VALIDATION_ERROR", "Invalid director status payload.", 400);
    }

    const admin = createSupabaseAdminClient();
    const { data: existing } = await admin
      .from("organization_memberships")
      .select("id, organization_id, status, role")
      .eq("id", parsed.data.membershipId)
      .in("role", ["director", "owner"])
      .maybeSingle();

    if (!existing) {
      return apiError("MEMBERSHIP_NOT_FOUND", "Director account not found.", 404);
    }

    const { error: updateErr } = await admin
      .from("organization_memberships")
      .update({ status: parsed.data.status })
      .eq("id", existing.id);

    if (updateErr) {
      return apiError("UPDATE_FAILED", "Could not update director status.", 500);
    }

    await recordAuditLog({
      organizationId: existing.organization_id,
      actorUserId: ceo.userId,
      actorRole: "super_admin",
      action: "ceo.director_status_updated",
      entityType: "organization_membership",
      entityId: existing.id,
      before: { status: existing.status },
      after: { status: parsed.data.status },
      ipAddress: ip,
    });

    return apiSuccess({ updated: true, membershipId: existing.id });
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError("INTERNAL_ERROR", "Failed to update director status.", 500);
  }
}
