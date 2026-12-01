"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  Building2,
  Copy,
  GraduationCap,
  Layers,
  LogOut,
  MailPlus,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import type { CeoDashboardData } from "@/lib/ceo/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CeoGrowthCharts } from "@/components/ceo/CeoGrowthCharts";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

export function CeoDashboardClient({
  ceoEmail,
  initialData,
}: {
  ceoEmail: string;
  initialData: CeoDashboardData;
}) {
  const router = useRouter();
  const [data, setData] = useState<CeoDashboardData>(initialData);
  const [refreshing, setRefreshing] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "suspended">("all");

  // Onboard institute form
  const [orgName, setOrgName] = useState("");
  const [orgSlug, setOrgSlug] = useState("");
  const [planCode, setPlanCode] = useState(
    initialData.plans[0]?.code ?? "starter",
  );
  const [defaultLocale, setDefaultLocale] = useState<"en" | "hi" | "mr">("en");
  const [primaryColor, setPrimaryColor] = useState("#4338ca");
  const [directorFullName, setDirectorFullName] = useState("");
  const [directorEmail, setDirectorEmail] = useState("");
  const [directorPhone, setDirectorPhone] = useState("");
  const [creatingOrg, setCreatingOrg] = useState(false);
  const [orgFeedback, setOrgFeedback] = useState<{
    type: "success" | "error";
    message: string;
    inviteLink?: string;
  } | null>(null);

  // Standalone director invitation form
  const [inviteOrgId, setInviteOrgId] = useState(
    initialData.institutes[0]?.id ?? "",
  );
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [invitePhone, setInvitePhone] = useState("");
  const [invitingDirector, setInvitingDirector] = useState(false);
  const [inviteFeedback, setInviteFeedback] = useState<{
    type: "success" | "error";
    message: string;
    inviteLink?: string;
  } | null>(null);

  const filteredInstitutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.institutes.filter((inst) => {
      if (statusFilter !== "all" && inst.status !== statusFilter) return false;
      if (!q) return true;
      return (
        inst.name.toLowerCase().includes(q) ||
        inst.slug.toLowerCase().includes(q)
      );
    });
  }, [data.institutes, searchQuery, statusFilter]);

  async function refreshDashboard() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/ceo/overview");
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        data?: CeoDashboardData;
      } | null;
      if (res.ok && json?.success && json.data) {
        setData(json.data);
        if (!inviteOrgId && json.data.institutes[0]?.id) {
          setInviteOrgId(json.data.institutes[0].id);
        }
      }
    } finally {
      setRefreshing(false);
    }
  }

  async function handleSignOut() {
    await fetch("/api/ceo/logout", { method: "POST" });
    router.refresh();
  }

  async function handleOnboardInstitute(e: React.FormEvent) {
    e.preventDefault();
    setOrgFeedback(null);
    setCreatingOrg(true);

    try {
      const res = await fetch("/api/ceo/institutes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: orgName,
          slug: orgSlug,
          planCode,
          defaultLocale,
          primaryColor,
          directorFullName,
          directorEmail,
          directorPhone,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        data?: {
          institute: { name: string; slug: string };
          directorInvite?: {
            email: string;
            deliveryMode: string;
            oneTimeActionLink?: string;
          } | null;
        };
        error?: { message?: string };
      } | null;

      if (!res.ok || !json?.success || !json.data) {
        setOrgFeedback({
          type: "error",
          message: json?.error?.message ?? "Failed to onboard institute.",
        });
        return;
      }

      setOrgName("");
      setOrgSlug("");
      setDirectorFullName("");
      setDirectorEmail("");
      setDirectorPhone("");

      const invite = json.data.directorInvite;
      setOrgFeedback({
        type: "success",
        message: invite
          ? `Onboarded ${json.data.institute.name} and created Director invitation (${invite.deliveryMode.replaceAll("_", " ")}).`
          : `Onboarded ${json.data.institute.name} (/${json.data.institute.slug}).`,
        inviteLink: invite?.oneTimeActionLink,
      });

      await refreshDashboard();
    } finally {
      setCreatingOrg(false);
    }
  }

  async function handleInviteDirector(e: React.FormEvent) {
    e.preventDefault();
    setInviteFeedback(null);
    setInvitingDirector(true);
    try {
      const res = await fetch("/api/ceo/directors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationId: inviteOrgId,
          fullName: inviteName,
          email: inviteEmail,
          phone: invitePhone,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        data?: {
          directorInvite: {
            email: string;
            deliveryMode: string;
            oneTimeActionLink?: string;
          };
        };
        error?: { message?: string };
      } | null;

      if (!res.ok || !json?.success || !json.data) {
        setInviteFeedback({
          type: "error",
          message: json?.error?.message ?? "Failed to invite director.",
        });
        return;
      }

      setInviteName("");
      setInviteEmail("");
      setInvitePhone("");
      setInviteFeedback({
        type: "success",
        message: `Invitation processed for ${json.data.directorInvite.email} (${json.data.directorInvite.deliveryMode.replaceAll("_", " ")}).`,
        inviteLink: json.data.directorInvite.oneTimeActionLink,
      });
      await refreshDashboard();
    } finally {
      setInvitingDirector(false);
    }
  }

  async function updateInstitute(
    organizationId: string,
    patch: {
      status?: "active" | "suspended";
      planCode?: string;
      subscriptionStatus?: "trialing" | "active" | "past_due" | "canceled";
    },
  ) {
    const res = await fetch("/api/ceo/institutes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ organizationId, ...patch }),
    });
    if (res.ok) {
      await refreshDashboard();
    }
  }

  async function updateDirectorStatus(
    membershipId: string,
    status: "active" | "invited" | "suspended",
  ) {
    const res = await fetch("/api/ceo/directors", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ membershipId, status }),
    });
    if (res.ok) {
      await refreshDashboard();
    }
  }

  async function resendDirectorInvite(d: CeoDashboardData["directors"][number]) {
    setInviteFeedback(null);
    const res = await fetch("/api/ceo/directors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        organizationId: d.organizationId,
        fullName: d.fullName,
        email: d.email,
        phone: d.phone ?? "",
      }),
    });
    const json = (await res.json().catch(() => null)) as {
      success?: boolean;
      data?: {
        directorInvite: {
          email: string;
          deliveryMode: string;
          oneTimeActionLink?: string;
        };
      };
    } | null;

    if (res.ok && json?.success && json.data) {
      setInviteFeedback({
        type: "success",
        message: `Resent invitation for ${json.data.directorInvite.email}.`,
        inviteLink: json.data.directorInvite.oneTimeActionLink,
      });
      await refreshDashboard();
    }
  }

  const s = data.summary;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-sm font-bold tracking-tight sm:text-base">
                InstituteOS CEO Control Center
              </h1>
              <p className="text-xs text-slate-400">
                Platform Operator · {ceoEmail}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={refreshDashboard}
              disabled={refreshing}
              className="border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800 hover:text-white"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              Refresh Live DB
            </Button>
            <Link
              href="/"
              className="inline-flex min-h-9 items-center rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
            >
              Marketing Site
            </Link>
            <Button size="sm" variant="danger" onClick={handleSignOut}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Executive KPI Cards */}
        <section aria-label="Platform Statistics">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center justify-between">
                  <span>Institutes</span>
                  <Building2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                </CardDescription>
                <CardTitle className="text-2xl">{s.totalInstitutes}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-600">
                {s.activeInstitutes} active · {s.suspendedInstitutes} suspended
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center justify-between">
                  <span>Students</span>
                  <GraduationCap className="h-4 w-4 text-cyan-600" aria-hidden="true" />
                </CardDescription>
                <CardTitle className="text-2xl">
                  {s.totalStudents.toLocaleString("en-IN")}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-600">
                {s.totalParents.toLocaleString("en-IN")} active parents
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center justify-between">
                  <span>Teachers &amp; Staff</span>
                  <Users className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                </CardDescription>
                <CardTitle className="text-2xl">
                  {s.totalEmployees.toLocaleString("en-IN")}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-600">
                {s.totalTeachers.toLocaleString("en-IN")} teachers across orgs
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center justify-between">
                  <span>Director Accounts</span>
                  <UserCheck className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                </CardDescription>
                <CardTitle className="text-2xl">{s.totalDirectors}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-600">
                {s.activeDirectors} active · {s.invitedDirectors} invited
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center justify-between">
                  <span>SaaS MRR / Fee Vol.</span>
                  <Activity className="h-4 w-4 text-amber-600" aria-hidden="true" />
                </CardDescription>
                <CardTitle className="text-2xl">
                  ₹{s.monthlyRecurringRevenueInr.toLocaleString("en-IN")}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-600">
                ₹{s.totalVerifiedFeeVolumeInr.toLocaleString("en-IN")} verified fees (
                {s.pendingFeeVerifications} pending)
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Growth Charts */}
        <CeoGrowthCharts
          growthSeries={data.growthSeries}
          planBreakdown={data.planBreakdown}
        />

        {/* Onboarding + Director Invitation Forms */}
        <section className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                Onboard New Institute
              </CardTitle>
              <CardDescription>
                Provision an isolated tenant, default branch, white-label branding,
                level/scholarship policies, and optionally invite its Director.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleOnboardInstitute} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="onboard-org-name"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Institute name *
                    </label>
                    <Input
                      id="onboard-org-name"
                      required
                      placeholder="Sankalp Career Institute"
                      value={orgName}
                      onChange={(e) => {
                        setOrgName(e.target.value);
                        if (!orgSlug) {
                          setOrgSlug(slugify(e.target.value));
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="onboard-org-slug"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Tenant slug *
                    </label>
                    <Input
                      id="onboard-org-slug"
                      required
                      placeholder="sankalp-career"
                      value={orgSlug}
                      onChange={(e) => setOrgSlug(slugify(e.target.value))}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="onboard-plan"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      SaaS plan
                    </label>
                    <select
                      id="onboard-plan"
                      value={planCode}
                      onChange={(e) => setPlanCode(e.target.value)}
                      className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                    >
                      {data.plans.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.name} (₹{p.priceMonthlyInr.toLocaleString("en-IN")}/mo)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="onboard-locale"
                        className="mb-1 block text-xs font-semibold text-slate-700"
                      >
                        Default locale
                      </label>
                      <select
                        id="onboard-locale"
                        value={defaultLocale}
                        onChange={(e) =>
                          setDefaultLocale(e.target.value as "en" | "hi" | "mr")
                        }
                        className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                      >
                        <option value="en">English</option>
                        <option value="hi">Hindi</option>
                        <option value="mr">Marathi</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="onboard-color"
                        className="mb-1 block text-xs font-semibold text-slate-700"
                      >
                        Brand color
                      </label>
                      <input
                        id="onboard-color"
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="h-11 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold text-slate-800">
                    Optional: Create &amp; Invite Institute Director Immediately
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <Input
                      placeholder="Director full name"
                      aria-label="Director full name"
                      value={directorFullName}
                      onChange={(e) => setDirectorFullName(e.target.value)}
                    />
                    <Input
                      type="email"
                      placeholder="director@institute.in"
                      aria-label="Director email"
                      value={directorEmail}
                      onChange={(e) => setDirectorEmail(e.target.value)}
                    />
                    <Input
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      aria-label="Director phone"
                      value={directorPhone}
                      onChange={(e) => setDirectorPhone(e.target.value)}
                    />
                  </div>
                </div>

                {orgFeedback ? (
                  <div
                    role="status"
                    className={
                      orgFeedback.type === "success"
                        ? "rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800"
                        : "rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
                    }
                  >
                    <p>{orgFeedback.message}</p>
                    {orgFeedback.inviteLink ? (
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          readOnly
                          value={orgFeedback.inviteLink}
                          aria-label="One-time director invitation link"
                          className="w-full rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px]"
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            void navigator.clipboard?.writeText(
                              orgFeedback.inviteLink!,
                            )
                          }
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <Button type="submit" disabled={creatingOrg}>
                  {creatingOrg ? "Provisioning Institute..." : "Create Institute"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Standalone Director Invitation */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MailPlus className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                Invite Institute Director
              </CardTitle>
              <CardDescription>
                Create a Director account and send a secure Supabase password-setup
                invitation link.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleInviteDirector} className="space-y-4">
                <div>
                  <label
                    htmlFor="invite-org"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Target institute *
                  </label>
                  <select
                    id="invite-org"
                    required
                    value={inviteOrgId}
                    onChange={(e) => setInviteOrgId(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
                  >
                    {data.institutes.length === 0 ? (
                      <option value="">No institutes available</option>
                    ) : (
                      data.institutes.map((inst) => (
                        <option key={inst.id} value={inst.id}>
                          {inst.name} (/{inst.slug})
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="invite-name"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Director full name *
                  </label>
                  <Input
                    id="invite-name"
                    required
                    placeholder="Prof. Arvind Deshmukh"
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-email"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Director email *
                  </label>
                  <Input
                    id="invite-email"
                    type="email"
                    required
                    placeholder="director@institute.in"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-phone"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Phone number
                  </label>
                  <Input
                    id="invite-phone"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={invitePhone}
                    onChange={(e) => setInvitePhone(e.target.value)}
                  />
                </div>

                {inviteFeedback ? (
                  <div
                    role="status"
                    className={
                      inviteFeedback.type === "success"
                        ? "rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800"
                        : "rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
                    }
                  >
                    <p>{inviteFeedback.message}</p>
                    {inviteFeedback.inviteLink ? (
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          readOnly
                          value={inviteFeedback.inviteLink}
                          aria-label="Director invitation link"
                          className="w-full rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px]"
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            void navigator.clipboard?.writeText(
                              inviteFeedback.inviteLink!,
                            )
                          }
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <Button
                  type="submit"
                  disabled={invitingDirector || !inviteOrgId}
                  className="w-full"
                >
                  {invitingDirector
                    ? "Sending Invitation..."
                    : "Create & Invite Director"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Institute Directory */}
        <Card>
          <CardHeader>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <CardTitle>Institute Directory &amp; Status Management</CardTitle>
                <CardDescription>
                  Manage tenant status, SaaS subscription tiers, and live counts.
                </CardDescription>
              </div>
              <div role="search" className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-3.5 left-3 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    aria-label="Search institutes"
                    placeholder="Search name or slug..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-56 pl-9"
                  />
                </div>
                <select
                  aria-label="Filter by institute status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value as "all" | "active" | "suspended",
                    )
                  }
                  className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active Only</option>
                  <option value="suspended">Suspended Only</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div
              tabIndex={0}
              role="region"
              aria-label="Registered Institutes Table"
              className="overflow-x-auto"
            >
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <tr>
                    <th className="py-3 pr-4">Institute</th>
                    <th className="py-3 pr-4">Students</th>
                    <th className="py-3 pr-4">Staff / Teachers</th>
                    <th className="py-3 pr-4">Verified Fees</th>
                    <th className="py-3 pr-4">SaaS Plan</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInstitutes.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-8 text-center text-sm text-slate-500"
                      >
                        No institutes match the current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredInstitutes.map((inst) => (
                      <tr key={inst.id} className="hover:bg-slate-50/70">
                        <th scope="row" className="py-3 pr-4 font-normal">
                          <p className="font-semibold text-slate-950">{inst.name}</p>
                          <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500">
                            /{inst.slug}
                          </p>
                        </th>
                        <td className="py-3 pr-4">{inst.stats.studentsCount}</td>
                        <td className="py-3 pr-4 text-xs text-slate-600">
                          {inst.stats.employeesCount} emp · {inst.stats.teachersCount}{" "}
                          tch
                        </td>
                        <td className="py-3 pr-4">
                          ₹{inst.stats.verifiedRevenueInr.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 pr-4">
                          <select
                            aria-label={`SaaS plan for ${inst.name}`}
                            value={inst.planCode}
                            onChange={(e) =>
                              void updateInstitute(inst.id, {
                                planCode: e.target.value,
                              })
                            }
                            className="min-h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium"
                          >
                            {data.plans.map((p) => (
                              <option key={p.code} value={p.code}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 pr-4">
                          <Badge
                            variant={
                              inst.status === "active" ? "success" : "danger"
                            }
                          >
                            {inst.status}
                          </Badge>
                        </td>
                        <td className="py-3">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              void updateInstitute(inst.id, {
                                status:
                                  inst.status === "active"
                                    ? "suspended"
                                    : "active",
                              })
                            }
                          >
                            {inst.status === "active" ? "Suspend" : "Activate"}
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Director Accounts & Platform Activity */}
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Director &amp; Owner Accounts</CardTitle>
              <CardDescription>
                Active and pending-invitation directors across all onboarded
                institutes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                tabIndex={0}
                role="region"
                aria-label="Director Accounts Table"
                className="overflow-x-auto"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-3">Director</th>
                      <th className="py-2.5 pr-3">Institute</th>
                      <th className="py-2.5 pr-3">Status</th>
                      <th className="py-2.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.directors.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="py-8 text-center text-sm text-slate-500"
                        >
                          No directors provisioned yet.
                        </td>
                      </tr>
                    ) : (
                      data.directors.map((d) => (
                        <tr key={d.membershipId}>
                          <td className="py-2.5 pr-3">
                            <p className="font-semibold text-slate-900">
                              {d.fullName}
                            </p>
                            <p className="text-xs text-slate-500">{d.email}</p>
                          </td>
                          <td className="py-2.5 pr-3 text-xs text-slate-700">
                            {d.organizationName}
                          </td>
                          <td className="py-2.5 pr-3">
                            <Badge
                              variant={
                                d.status === "active"
                                  ? "success"
                                  : d.status === "invited"
                                    ? "warning"
                                    : "danger"
                              }
                            >
                              {d.status}
                            </Badge>
                          </td>
                          <td className="py-2.5">
                            <div className="flex flex-wrap gap-1.5">
                              {d.email ? (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => void resendDirectorInvite(d)}
                                >
                                  Invite
                                </Button>
                              ) : null}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  void updateDirectorStatus(
                                    d.membershipId,
                                    d.status === "suspended"
                                      ? "active"
                                      : "suspended",
                                  )
                                }
                              >
                                {d.status === "suspended"
                                  ? "Activate"
                                  : "Suspend"}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                Platform Activity &amp; Audit Trail
              </CardTitle>
              <CardDescription>
                Recent security, onboarding, and status events from{" "}
                <code>audit_logs</code>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {data.auditLogs.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">
                  No audit events recorded yet.
                </p>
              ) : (
                <ul className="max-h-96 space-y-2.5 overflow-y-auto pr-1 text-xs">
                  {data.auditLogs.slice(0, 20).map((log) => (
                    <li
                      key={log.id}
                      className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">
                          {log.action}
                        </span>
                        <span className="rounded bg-white px-2 py-0.5 text-[10px] font-medium text-slate-600">
                          {log.actorRole}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {log.entityType} ·{" "}
                        {new Date(log.createdAt).toLocaleString("en-IN")}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
