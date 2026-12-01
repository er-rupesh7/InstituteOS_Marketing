"use client";

import { useState } from "react";
import {
  Award,
  BarChart3,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

type PreviewTabId = "director" | "admissions" | "exams" | "fees";

const TABS: { id: PreviewTabId; label: string }[] = [
  { id: "director", label: "Director View" },
  { id: "admissions", label: "Admissions CRM" },
  { id: "exams", label: "Proctored Exams" },
  { id: "fees", label: "UPI Fee Ledger" },
];

export function HeroWorkspacePreview() {
  const [active, setActive] = useState<PreviewTabId>("director");

  return (
    <div className="relative rounded-3xl border border-slate-200/90 bg-white p-2 shadow-2xl shadow-slate-900/10">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100">
        {/* Top chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="ml-2 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
              apex-academy.instituteos.app
            </span>
          </div>
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
            Interactive Preview · Sample Workspace
          </span>
        </div>

        {/* Sub-toolbar tabs */}
        <div
          role="tablist"
          aria-label="Workspace preview modules"
          className="flex gap-1 overflow-x-auto border-b border-slate-800 bg-slate-900/60 px-3 py-2"
        >
          {TABS.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-indigo-400",
                  selected
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Workspace body */}
        <div className="p-4 sm:p-5">
          {active === "director" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">Active Batches</p>
                  <p className="mt-1 text-xl font-bold text-white">12</p>
                  <p className="mt-0.5 text-[11px] text-emerald-400">
                    Main + 2 Branches
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">Level Distribution</p>
                  <p className="mt-1 text-xl font-bold text-white">A+ to D</p>
                  <p className="mt-0.5 text-[11px] text-indigo-300">
                    Policy-driven bands
                  </p>
                </div>
                <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3 sm:col-span-1">
                  <p className="text-[11px] text-slate-400">Fee Queue</p>
                  <p className="mt-1 text-xl font-bold text-white">UTR Sync</p>
                  <p className="mt-0.5 text-[11px] text-amber-300">
                    Manual verification ready
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    Placement &amp; Scholarship Engine
                  </span>
                  <span className="text-slate-400">Server-Verified</span>
                </div>
                <div className="space-y-2">
                  {[
                    { band: "Band A+ (90%+)", label: "Merit Platinum Slab", w: "86%" },
                    { band: "Band A (75–89%)", label: "Merit Gold Slab", w: "68%" },
                    { band: "Band B (60–74%)", label: "Core Target Batch", w: "52%" },
                  ].map((row) => (
                    <div key={row.band} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-300">{row.band}</span>
                        <span className="text-slate-400">{row.label}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                          style={{ width: row.w }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {active === "admissions" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-medium text-slate-200">
                  <Users className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Enquiry Pipeline &amp; Tracking Codes
                </span>
                <span>Counsellor Queue</span>
              </div>
              <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/80 text-xs">
                {[
                  {
                    name: "Sample Enquiry · JEE 2-Year",
                    code: "ENQ-2026-041",
                    stage: "Test Scheduled",
                    tone: "text-cyan-300 bg-cyan-500/10 border-cyan-500/30",
                  },
                  {
                    name: "Sample Enquiry · NEET Target",
                    code: "ENQ-2026-042",
                    stage: "Scholarship Offered",
                    tone: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
                  },
                  {
                    name: "Sample Enquiry · Class 9 Foundation",
                    code: "ENQ-2026-043",
                    stage: "Guardian Consent Pending",
                    tone: "text-amber-300 bg-amber-500/10 border-amber-500/30",
                  },
                ].map((item) => (
                  <div
                    key={item.code}
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                        {item.code}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                        item.tone,
                      )}
                    >
                      {item.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {active === "exams" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Server-Scored Assessment &amp; Proctoring
                </span>
                <span className="text-emerald-400">Answer Keys Isolated</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                  <p className="font-semibold text-white">Camera &amp; Focus Telemetry</p>
                  <p className="mt-1 text-slate-400">
                    Snapshots stored in private org-scoped buckets; tab-switch events
                    logged for admin review.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                  <p className="font-semibold text-white">Automated Weak-Topic Plan</p>
                  <p className="mt-1 text-slate-400">
                    Missed sub-topics immediately generate targeted remedial DPPs and
                    level placement updates.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-300">
                <Award className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                Scholarship award recommendations require director approval before fee
                invoice adjustment.
              </div>
            </div>
          ) : null}

          {active === "fees" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-200">
                  <CreditCard className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  Manual UPI &amp; Bank Verification Ledger
                </span>
                <span className="text-slate-400">UTR Deduplicated</span>
              </div>
              <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Installment #1 · UTR 432910884122</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800 pt-2">
                  <span className="text-slate-300">Installment #2 · Bank NEFT Ref</span>
                  <span className="text-amber-300">Pending Review</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Immutable audit trail on every approval
                  </span>
                  <span>Zero Gateway Markup</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
