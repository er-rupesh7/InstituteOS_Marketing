import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export interface CeoInstituteRow {
  id: string;
  name: string;
  slug: string;
  status: "active" | "suspended";
  defaultLocale: string;
  primaryColor: string;
  createdAt: string;
  planCode: string;
  planName: string;
  subscriptionStatus: string;
  stats: {
    studentsCount: number;
    teachersCount: number;
    employeesCount: number;
    parentsCount: number;
    directorsCount: number;
    verifiedRevenueInr: number;
    pendingVerificationCount: number;
  };
}

export interface CeoDirectorRow {
  membershipId: string;
  userId: string;
  organizationId: string;
  organizationName: string;
  organizationSlug: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: "active" | "invited" | "suspended";
  createdAt: string;
}

export interface CeoGrowthPoint {
  monthKey: string;
  label: string;
  institutes: number;
  students: number;
}

export interface CeoDashboardData {
  summary: {
    totalInstitutes: number;
    activeInstitutes: number;
    suspendedInstitutes: number;
    totalStudents: number;
    totalTeachers: number;
    totalParents: number;
    totalEmployees: number;
    totalDirectors: number;
    activeDirectors: number;
    invitedDirectors: number;
    monthlyRecurringRevenueInr: number;
    totalVerifiedFeeVolumeInr: number;
    pendingFeeVerifications: number;
  };
  institutes: CeoInstituteRow[];
  directors: CeoDirectorRow[];
  plans: {
    id: string;
    code: string;
    name: string;
    priceMonthlyInr: number;
    priceYearlyInr: number;
    maxStudents: number;
  }[];
  growthSeries: CeoGrowthPoint[];
  planBreakdown: { code: string; name: string; count: number }[];
  auditLogs: {
    id: string;
    organizationId: string | null;
    actorRole: string;
    action: string;
    entityType: string;
    entityId: string;
    createdAt: string;
  }[];
}

function buildRecentMonthBuckets(monthCount = 6): {
  key: string;
  label: string;
}[] {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "2-digit",
  });
  const now = new Date();
  const buckets: { key: string; label: string }[] = [];
  for (let offset = monthCount - 1; offset >= 0; offset--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
    buckets.push({ key, label: formatter.format(d) });
  }
  return buckets;
}

export async function loadCeoDashboardData(): Promise<CeoDashboardData> {
  const admin = createSupabaseAdminClient();

  const [orgsRes, subsRes, plansRes, membershipsRes, studentsRes, paymentsRes, auditRes] =
    await Promise.all([
      admin
        .from("organizations")
        .select("id, name, slug, status, default_locale, primary_color, created_at")
        .order("created_at", { ascending: false }),
      admin
        .from("saas_subscriptions")
        .select(
          "organization_id, status, saas_plans(code, name, price_monthly_inr)",
        ),
      admin
        .from("saas_plans")
        .select("id, code, name, price_monthly_inr, price_yearly_inr, max_students")
        .eq("is_active", true)
        .order("price_monthly_inr", { ascending: true }),
      admin
        .from("organization_memberships")
        .select(
          "id, organization_id, user_id, role, status, created_at, profiles(full_name, email, phone)",
        )
        .order("created_at", { ascending: false }),
      admin.from("students").select("id, organization_id, status, created_at"),
      admin
        .from("fee_payments")
        .select("organization_id, amount_inr, status"),
      admin
        .from("audit_logs")
        .select("id, organization_id, actor_role, action, entity_type, entity_id, created_at")
        .order("created_at", { ascending: false })
        .limit(40),
    ]);

  const orgs = orgsRes.data ?? [];
  const subs = subsRes.data ?? [];
  const plans = plansRes.data ?? [];
  const memberships = membershipsRes.data ?? [];
  const students = studentsRes.data ?? [];
  const payments = paymentsRes.data ?? [];
  const audits = auditRes.data ?? [];

  const orgById = new Map(orgs.map((o) => [o.id, o]));
  const subByOrgId = new Map(subs.map((s) => [s.organization_id, s]));

  const EMPLOYEE_ROLES = new Set([
    "owner",
    "director",
    "admin",
    "management",
    "counsellor",
    "teacher",
  ]);

  const institutes: CeoInstituteRow[] = orgs.map((org) => {
    const orgStudents = students.filter((s) => s.organization_id === org.id);
    const orgMembers = memberships.filter((m) => m.organization_id === org.id);
    const orgPayments = payments.filter((p) => p.organization_id === org.id);
    const rawSub = subByOrgId.get(org.id);
    const rawPlan = rawSub
      ? Array.isArray(rawSub.saas_plans)
        ? rawSub.saas_plans[0]
        : rawSub.saas_plans
      : null;

    const verifiedRevenueInr = orgPayments
      .filter((p) => p.status === "received" || p.status === "captured")
      .reduce((sum, p) => sum + Number(p.amount_inr ?? 0), 0);

    return {
      id: org.id,
      name: org.name,
      slug: org.slug,
      status: org.status === "suspended" ? "suspended" : "active",
      defaultLocale: org.default_locale ?? "en",
      primaryColor: org.primary_color ?? "#1d4ed8",
      createdAt: org.created_at,
      planCode: rawPlan?.code ? String(rawPlan.code) : "starter",
      planName: rawPlan?.name ? String(rawPlan.name) : "Starter Academy",
      subscriptionStatus: rawSub?.status ? String(rawSub.status) : "trialing",
      stats: {
        studentsCount: orgStudents.length,
        teachersCount: orgMembers.filter(
          (m) => m.role === "teacher" && m.status === "active",
        ).length,
        employeesCount: orgMembers.filter(
          (m) => EMPLOYEE_ROLES.has(m.role) && m.status === "active",
        ).length,
        parentsCount: orgMembers.filter(
          (m) => m.role === "parent" && m.status === "active",
        ).length,
        directorsCount: orgMembers.filter(
          (m) => m.role === "director" || m.role === "owner",
        ).length,
        verifiedRevenueInr: Math.round(verifiedRevenueInr * 100) / 100,
        pendingVerificationCount: orgPayments.filter(
          (p) => p.status === "pending_verification",
        ).length,
      },
    };
  });

  const directors: CeoDirectorRow[] = memberships
    .filter((m) => m.role === "director" || m.role === "owner")
    .map((m) => {
      const org = orgById.get(m.organization_id);
      const profile = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
      return {
        membershipId: m.id,
        userId: m.user_id,
        organizationId: m.organization_id,
        organizationName: org?.name ?? "Unknown Institute",
        organizationSlug: org?.slug ?? "",
        fullName: profile?.full_name || "Unnamed Director",
        email: profile?.email || "",
        phone: profile?.phone ?? null,
        status:
          m.status === "invited"
            ? "invited"
            : m.status === "suspended"
              ? "suspended"
              : "active",
        createdAt: m.created_at,
      };
    });

  const monthlyRecurringRevenueInr = subs
    .filter((s) => s.status === "active")
    .reduce((sum, s) => {
      const rawPlan = Array.isArray(s.saas_plans)
        ? s.saas_plans[0]
        : s.saas_plans;
      return sum + Number(rawPlan?.price_monthly_inr ?? 0);
    }, 0);

  const totalVerifiedFeeVolumeInr = institutes.reduce(
    (sum, inst) => sum + inst.stats.verifiedRevenueInr,
    0,
  );

  const pendingFeeVerifications = institutes.reduce(
    (sum, inst) => sum + inst.stats.pendingVerificationCount,
    0,
  );

  const buckets = buildRecentMonthBuckets(6);
  const growthSeries: CeoGrowthPoint[] = buckets.map((bucket) => ({
    monthKey: bucket.key,
    label: bucket.label,
    institutes: orgs.filter((o) => o.created_at.startsWith(bucket.key)).length,
    students: students.filter((s) => s.created_at.startsWith(bucket.key)).length,
  }));

  const planCounts = new Map<string, number>();
  for (const inst of institutes) {
    planCounts.set(inst.planCode, (planCounts.get(inst.planCode) ?? 0) + 1);
  }

  const planBreakdown = plans.map((p) => ({
    code: p.code,
    name: p.name,
    count: planCounts.get(p.code) ?? 0,
  }));

  return {
    summary: {
      totalInstitutes: institutes.length,
      activeInstitutes: institutes.filter((i) => i.status === "active").length,
      suspendedInstitutes: institutes.filter((i) => i.status === "suspended").length,
      totalStudents: students.length,
      totalTeachers: memberships.filter(
        (m) => m.role === "teacher" && m.status === "active",
      ).length,
      totalParents: memberships.filter(
        (m) => m.role === "parent" && m.status === "active",
      ).length,
      totalEmployees: memberships.filter(
        (m) => EMPLOYEE_ROLES.has(m.role) && m.status === "active",
      ).length,
      totalDirectors: directors.length,
      activeDirectors: directors.filter((d) => d.status === "active").length,
      invitedDirectors: directors.filter((d) => d.status === "invited").length,
      monthlyRecurringRevenueInr,
      totalVerifiedFeeVolumeInr: Math.round(totalVerifiedFeeVolumeInr * 100) / 100,
      pendingFeeVerifications,
    },
    institutes,
    directors,
    plans: plans.map((p) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      priceMonthlyInr: Number(p.price_monthly_inr),
      priceYearlyInr: Number(p.price_yearly_inr),
      maxStudents: Number(p.max_students),
    })),
    growthSeries,
    planBreakdown,
    auditLogs: audits.map((a) => ({
      id: a.id,
      organizationId: a.organization_id,
      actorRole: a.actor_role,
      action: a.action,
      entityType: a.entity_type,
      entityId: a.entity_id,
      createdAt: a.created_at,
    })),
  };
}
