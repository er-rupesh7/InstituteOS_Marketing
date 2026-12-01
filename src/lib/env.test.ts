import { describe, expect, it } from "vitest";
import { validateEnvironment } from "@/lib/env";

describe("validateEnvironment", () => {
  it("reports missing Supabase keys when placeholders or empty values are present", () => {
    const result = validateEnvironment({
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
      NEXT_PUBLIC_SUPABASE_URL: "https://your-project-ref.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "",
      SUPABASE_SERVICE_ROLE_KEY: "",
    });

    expect(result.supabasePublicReady).toBe(false);
    expect(result.supabaseServerReady).toBe(false);
    expect(result.missingKeys).toEqual([
      "NEXT_PUBLIC_SUPABASE_URL",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      "SUPABASE_SERVICE_ROLE_KEY",
    ]);
  });

  it("marks server ready when public and service keys are valid", () => {
    const result = validateEnvironment({
      NEXT_PUBLIC_APP_URL: "https://instituteos.in",
      NEXT_PUBLIC_APP_NAME: "InstituteOS",
      NEXT_PUBLIC_INSTITUTE_APP_URL: "https://app.instituteos.in",
      NEXT_PUBLIC_SUPABASE_URL: "https://abcdefg.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "a".repeat(32),
      SUPABASE_SERVICE_ROLE_KEY: "b".repeat(32),
      CEO_BOOTSTRAP_PASSWORD: "TempBootstrapPassword1!",
    });

    expect(result.supabasePublicReady).toBe(true);
    expect(result.supabaseServerReady).toBe(true);
    expect(result.ceoBootstrapConfigured).toBe(true);
    expect(result.missingKeys).toEqual([]);
  });
});
