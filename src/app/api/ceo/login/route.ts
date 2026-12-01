import type { NextRequest } from "next/server";
import { ceoLoginSchema } from "@/lib/validators";
import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { recordAuditLog } from "@/lib/security/audit";
import { validateEnvironment } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const env = validateEnvironment();
  if (!env.supabaseServerReady) {
    return apiError(
      "SUPABASE_NOT_CONFIGURED",
      "Supabase environment variables are not configured.",
      503,
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`ceo-login:${ip}`, 10, 15 * 60_000);
  if (!rl.allowed) {
    return apiError(
      "RATE_LIMITED",
      "Too many login attempts. Please try again later.",
      429,
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = ceoLoginSchema.safeParse(body);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", "Enter a valid email and password.", 400);
  }

  const email = parsed.data.email.toLowerCase();
  const supabase = await createSupabaseServerClient();

  const { data: authData, error: authError } =
    await supabase.auth.signInWithPassword({
      email,
      password: parsed.data.password,
    });

  if (authError || !authData.user) {
    await recordAuditLog({
      organizationId: null,
      actorUserId: null,
      actorRole: "anonymous",
      action: "ceo.login_failed",
      entityType: "platform_admin",
      entityId: email,
      ipAddress: ip,
    });
    return apiError("INVALID_CREDENTIALS", "Invalid email or password.", 401);
  }

  const admin = createSupabaseAdminClient();
  const { data: platformAdmin } = await admin
    .from("platform_admins")
    .select("user_id, email, is_active")
    .eq("user_id", authData.user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!platformAdmin) {
    await supabase.auth.signOut();
    await recordAuditLog({
      organizationId: null,
      actorUserId: authData.user.id,
      actorRole: "unauthorized_user",
      action: "ceo.login_denied_non_platform_admin",
      entityType: "platform_admin",
      entityId: authData.user.id,
      ipAddress: ip,
    });
    return apiError(
      "CEO_FORBIDDEN",
      "Access denied: this account does not have active Platform Admin privileges.",
      403,
    );
  }

  const mustChangePassword = Boolean(
    (authData.user.user_metadata as { must_change_password?: unknown } | undefined)
      ?.must_change_password === true,
  );

  await recordAuditLog({
    organizationId: null,
    actorUserId: platformAdmin.user_id,
    actorRole: "super_admin",
    action: "ceo.login_succeeded",
    entityType: "platform_admin",
    entityId: platformAdmin.user_id,
    after: { mustChangePassword },
    ipAddress: ip,
  });

  return apiSuccess({
    authenticated: true,
    mustChangePassword,
    email: platformAdmin.email,
  });
}
