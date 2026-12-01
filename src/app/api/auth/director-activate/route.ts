import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import type { NextRequest } from "next/server";
import { validateEnvironment } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { recordAuditLog } from "@/lib/security/audit";

export async function POST(request: NextRequest) {
  const env = validateEnvironment();
  if (!env.supabaseServerReady) {
    return apiError(
      "SUPABASE_NOT_CONFIGURED",
      "Supabase environment variables are not configured.",
      503,
    );
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return apiError("UNAUTHORIZED", "Valid invited session is required.", 401);
  }

  const admin = createSupabaseAdminClient();
  const { data: memberships, error } = await admin
    .from("organization_memberships")
    .update({ status: "active" })
    .eq("user_id", user.id)
    .eq("role", "director")
    .eq("status", "invited")
    .select("id, organization_id");

  if (error) {
    return apiError("ACTIVATION_FAILED", "Could not activate director membership.", 500);
  }

  for (const m of memberships ?? []) {
    await recordAuditLog({
      organizationId: m.organization_id,
      actorUserId: user.id,
      actorRole: "director",
      action: "director.invitation_accepted",
      entityType: "organization_membership",
      entityId: m.id,
      after: { status: "active" },
      ipAddress: getClientIp(request),
    });
  }

  return apiSuccess({
    activatedCount: memberships?.length ?? 0,
    instituteAppUrl: env.instituteAppUrl,
  });
}
