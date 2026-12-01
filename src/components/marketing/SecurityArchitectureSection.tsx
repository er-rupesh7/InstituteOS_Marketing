import { Database, FileCheck2, KeyRound, Lock, Shield, UserCheck } from "lucide-react";

const SECURITY_CONTROLS = [
  {
    icon: Database,
    title: "PostgreSQL Row-Level Security (RLS)",
    detail:
      "Every tenant table enforces organization-scoped RLS predicates at the database engine layer so cross-institute data leakage is blocked even beneath API routes.",
  },
  {
    icon: KeyRound,
    title: "Server-Side Scoring & Isolated Answer Keys",
    detail:
      "Correct options reside in protected `question_answer_keys` tables never readable by student sessions. Exam timers and grading execute strictly on the server.",
  },
  {
    icon: Lock,
    title: "Private Signed Storage Buckets",
    detail:
      "Proctoring camera snapshots, student documents, and payment proofs live in private buckets governed by `<organization_id>/...` path ownership policies.",
  },
  {
    icon: UserCheck,
    title: "Minor Protection & Explicit Guardian Consent",
    detail:
      "Dedicated consent records govern camera proctoring, data processing, and topper result publication—backed by database check constraints.",
  },
  {
    icon: Shield,
    title: "Strict Platform vs. Tenant Isolation",
    detail:
      "Institute owners and directors belong to `organization_memberships`, completely separate from `platform_admins` controlling the CEO Control Center.",
  },
  {
    icon: FileCheck2,
    title: "Immutable Administrative Audit Trail",
    detail:
      "Institute provisioning, director invitations, fee verifications, and scholarship overrides write structured before/after snapshots to `audit_logs`.",
  },
] as const;

export function SecurityArchitectureSection() {
  return (
    <section
      id="architecture"
      className="bg-grid-dark relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Security &amp; Multi-Tenant Architecture
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Database-enforced tenant isolation designed for institutional trust
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Coaching institutes handle minor student records, competitive exam IP,
            and fee ledgers. InstituteOS embeds security controls directly into
            PostgreSQL policies, storage paths, and server-only verification.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECURITY_CONTROLS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-6 backdrop-blur-xs"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
