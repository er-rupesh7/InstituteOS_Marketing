import { validateEnvironment } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export interface SaasPlanSummary {
  code: string;
  name: string;
  priceMonthlyInr: number;
  priceYearlyInr: number;
  maxStudents: number;
  maxStorageGb: number;
  features: Record<string, boolean>;
}

const FALLBACK_PLANS: SaasPlanSummary[] = [
  {
    code: "starter",
    name: "Starter Academy",
    priceMonthlyInr: 1999,
    priceYearlyInr: 19990,
    maxStudents: 200,
    maxStorageGb: 10,
    features: {
      proctoring: false,
      custom_domain: false,
      dpp_generator: true,
    },
  },
  {
    code: "growth",
    name: "Growth Institute",
    priceMonthlyInr: 4999,
    priceYearlyInr: 49990,
    maxStudents: 1000,
    maxStorageGb: 50,
    features: {
      proctoring: true,
      custom_domain: false,
      dpp_generator: true,
    },
  },
  {
    code: "pro",
    name: "Enterprise Network",
    priceMonthlyInr: 9999,
    priceYearlyInr: 99990,
    maxStudents: 5000,
    maxStorageGb: 250,
    features: {
      proctoring: true,
      custom_domain: true,
      dpp_generator: true,
      multi_branch: true,
    },
  },
];

export async function getMarketingPlans(): Promise<{
  plans: SaasPlanSummary[];
  source: "supabase" | "defaults";
}> {
  const env = validateEnvironment();
  if (!env.supabaseServerReady) {
    return { plans: FALLBACK_PLANS, source: "defaults" };
  }

  try {
    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .from("saas_plans")
      .select(
        "code, name, price_monthly_inr, price_yearly_inr, max_students, max_storage_gb, features_json, is_active",
      )
      .eq("is_active", true)
      .order("price_monthly_inr", { ascending: true });

    if (error || !data || data.length === 0) {
      return { plans: FALLBACK_PLANS, source: "defaults" };
    }

    const plans: SaasPlanSummary[] = data.map((row) => ({
      code: String(row.code),
      name: String(row.name),
      priceMonthlyInr: Number(row.price_monthly_inr),
      priceYearlyInr: Number(row.price_yearly_inr),
      maxStudents: Number(row.max_students),
      maxStorageGb: Number(row.max_storage_gb),
      features:
        row.features_json && typeof row.features_json === "object"
          ? (row.features_json as Record<string, boolean>)
          : {},
    }));

    return { plans, source: "supabase" };
  } catch {
    return { plans: FALLBACK_PLANS, source: "defaults" };
  }
}
