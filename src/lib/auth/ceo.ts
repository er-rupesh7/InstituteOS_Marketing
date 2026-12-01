import crypto from "node:crypto";
import { validateEnvironment } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export class CeoAuthError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "CeoAuthError";
  }
}

export interface CeoContext {
  userId: string;
  email: string;
  fullName: string;
  mustChangePassword: boolean;
}

export interface CeoBootstrapStatus {
  supabaseReady: boolean;
  bootstrapPasswordSet: boolean;
  initialized: boolean;
  bootstrapAllowed: boolean;
  activeAdminCount: number;
}

export function constantTimeMatch(input: string, expected: string): boolean {
  const a = Buffer.from(input, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) {
    // Perform a dummy comparison of equal length to avoid early return timing leaks
    crypto.timingSafeEqual(a, a);
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

/**
 * Checks whether the one-time CEO bootstrap flow is still permitted.
 * Bootstrap is automatically and permanently disabled once `platform_settings.ceo_bootstrap_state`
 * is initialized OR any active `platform_admins` record exists.
 */
export async function getCeoBootstrapStatus(): Promise<CeoBootstrapStatus> {
  const env = validateEnvironment();
  const bootstrapPasswordSet = Boolean(
    process.env.CEO_BOOTSTRAP_PASSWORD &&
      process.env.CEO_BOOTSTRAP_PASSWORD.trim().length > 0,
  );

  if (!env.supabaseServerReady) {
    return {
      supabaseReady: false,
      bootstrapPasswordSet,
      initialized: false,
      bootstrapAllowed: false,
      activeAdminCount: 0,
    };
  }

  const admin = createSupabaseAdminClient();
  const [settingsRes, adminsRes] = await Promise.all([
    admin
      .from("platform_settings")
      .select("value_json")
      .eq("key", "ceo_bootstrap_state")
      .maybeSingle(),
    admin
      .from("platform_admins")
      .select("user_id", { count: "exact", head: true })
      .eq("is_active", true),
  ]);

  if (settingsRes.error || adminsRes.error) {
    throw new CeoAuthError(
      "CEO_BOOTSTRAP_STATUS_FAILED",
      "Database error verifying CEO bootstrap state. Ensure Supabase service_role privileges are configured.",
      503,
    );
  }

  const stateJson = settingsRes.data?.value_json as
    | { initialized?: boolean; disabled?: boolean }
    | null
    | undefined;
  const activeAdminCount = adminsRes.count ?? 0;
  const initialized = Boolean(stateJson?.initialized) || activeAdminCount > 0;

  return {
    supabaseReady: true,
    bootstrapPasswordSet,
    initialized,
    bootstrapAllowed: !initialized && bootstrapPasswordSet,
    activeAdminCount,
  };
}

/**
 * Strictly verifies that the current Supabase Auth session belongs to an active
 * `platform_admins` record. Institute owners, directors, and staff are NEVER granted access.
 */
export async function resolveCeoContext(options?: {
  allowPendingPasswordChange?: boolean;
}): Promise<CeoContext> {
  const env = validateEnvironment();
  if (!env.supabaseServerReady) {
    throw new CeoAuthError(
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
    throw new CeoAuthError("UNAUTHORIZED", "CEO authentication required.", 401);
  }

  const admin = createSupabaseAdminClient();
  const { data: platformAdmin, error: adminErr } = await admin
    .from("platform_admins")
    .select("user_id, email, is_active")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (adminErr) {
    throw new CeoAuthError(
      "CEO_VERIFICATION_FAILED",
      "Unable to verify Platform Admin privileges against Supabase.",
      503,
    );
  }

  if (!platformAdmin) {
    throw new CeoAuthError(
      "CEO_FORBIDDEN",
      "Access denied: active Platform Admin privileges are required.",
      403,
    );
  }

  const mustChangePassword = Boolean(
    (user.user_metadata as { must_change_password?: unknown } | undefined)
      ?.must_change_password === true,
  );

  if (mustChangePassword && !options?.allowPendingPasswordChange) {
    throw new CeoAuthError(
      "PASSWORD_CHANGE_REQUIRED",
      "Permanent password change is required before accessing CEO controls.",
      403,
    );
  }

  const fullName =
    typeof (user.user_metadata as { full_name?: unknown } | undefined)
      ?.full_name === "string"
      ? String(
          (user.user_metadata as { full_name?: unknown }).full_name,
        )
      : platformAdmin.email;

  return {
    userId: platformAdmin.user_id,
    email: platformAdmin.email,
    fullName,
    mustChangePassword,
  };
}
