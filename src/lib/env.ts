import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("InstituteOS"),
  NEXT_PUBLIC_INSTITUTE_APP_URL: z.string().url().default("http://localhost:3001"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20).optional(),
});

const serverEnvSchema = publicEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20).optional(),
  CEO_BOOTSTRAP_PASSWORD: z.string().min(8).optional(),
});

export interface EnvValidationResult {
  appUrl: string;
  appName: string;
  instituteAppUrl: string;
  supabasePublicReady: boolean;
  supabaseServerReady: boolean;
  ceoBootstrapConfigured: boolean;
  missingKeys: string[];
}

function emptyToUndefined(value: string | undefined): string | undefined {
  if (!value || value.trim().length === 0) return undefined;
  if (
    value.includes("your-project-ref") ||
    value.includes("your-supabase-")
  ) {
    return undefined;
  }
  return value.trim();
}

export function validateEnvironment(
  env: Record<string, string | undefined> = process.env,
): EnvValidationResult {
  const normalized = {
    NEXT_PUBLIC_APP_URL: emptyToUndefined(env.NEXT_PUBLIC_APP_URL),
    NEXT_PUBLIC_APP_NAME: emptyToUndefined(env.NEXT_PUBLIC_APP_NAME),
    NEXT_PUBLIC_INSTITUTE_APP_URL: emptyToUndefined(
      env.NEXT_PUBLIC_INSTITUTE_APP_URL,
    ),
    NEXT_PUBLIC_SUPABASE_URL: emptyToUndefined(env.NEXT_PUBLIC_SUPABASE_URL),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: emptyToUndefined(
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    ),
    SUPABASE_SERVICE_ROLE_KEY: emptyToUndefined(env.SUPABASE_SERVICE_ROLE_KEY),
    CEO_BOOTSTRAP_PASSWORD: emptyToUndefined(env.CEO_BOOTSTRAP_PASSWORD),
  };

  const parsed = serverEnvSchema.safeParse(normalized);
  const missingKeys: string[] = [];

  if (!normalized.NEXT_PUBLIC_SUPABASE_URL) {
    missingKeys.push("NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!normalized.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    missingKeys.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }
  if (!normalized.SUPABASE_SERVICE_ROLE_KEY) {
    missingKeys.push("SUPABASE_SERVICE_ROLE_KEY");
  }

  const supabasePublicReady = Boolean(
    parsed.success &&
      parsed.data.NEXT_PUBLIC_SUPABASE_URL &&
      parsed.data.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
  const supabaseServerReady = Boolean(
    supabasePublicReady &&
      parsed.success &&
      parsed.data.SUPABASE_SERVICE_ROLE_KEY,
  );

  return {
    appUrl: normalized.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    appName: normalized.NEXT_PUBLIC_APP_NAME ?? "InstituteOS",
    instituteAppUrl:
      normalized.NEXT_PUBLIC_INSTITUTE_APP_URL ?? "http://localhost:3001",
    supabasePublicReady,
    supabaseServerReady,
    ceoBootstrapConfigured: Boolean(
      parsed.success && parsed.data.CEO_BOOTSTRAP_PASSWORD,
    ),
    missingKeys,
  };
}
