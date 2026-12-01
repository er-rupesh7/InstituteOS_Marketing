"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  Users,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

const ROLE_ICONS = {
  director: Building2,
  management: Briefcase,
  teacher: BookOpen,
  student: GraduationCap,
  parent: Users,
} as const;

export function ConnectedRolesSection() {
  const { copy } = useMarketingLocale();
  const cr = copy.connectedRoles;
  const [activeRoleId, setActiveRoleId] = useState(cr.roles[0]!.id);
  const activeRole =
    cr.roles.find((r) => r.id === activeRoleId) ?? cr.roles[0]!;

  return (
    <section
      id="connected-roles"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
            {cr.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {cr.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {cr.subheading}
          </p>
        </div>

        {/* Visual 5-Role Connected Pipeline */}
        <div
          role="tablist"
          aria-label={cr.heading}
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {cr.roles.map((role, index) => {
            const Icon = ROLE_ICONS[role.id];
            const selected = role.id === activeRole.id;

            return (
              <div key={role.id} className="relative flex items-stretch">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveRoleId(role.id)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      setActiveRoleId(
                        cr.roles[(index + 1) % cr.roles.length]!.id,
                      );
                    } else if (e.key === "ArrowLeft") {
                      setActiveRoleId(
                        cr.roles[
                          (index - 1 + cr.roles.length) % cr.roles.length
                        ]!.id,
                      );
                    }
                  }}
                  className={cn(
                    "flex w-full cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
                    selected
                      ? "border-indigo-600 bg-indigo-50/75 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl",
                          selected
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-700",
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-400">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-950">
                      {role.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-indigo-700">
                      {role.roleTag}
                    </p>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {role.summary}
                  </p>
                </button>

                {index < cr.roles.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-2xs lg:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Live Connected Workspace Preview */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-bold text-slate-900">
                {activeRole.screenTitle}
              </span>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
              {copy.common.sampleDataBadge}
            </span>
          </div>

          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wide text-indigo-600 uppercase">
                {activeRole.roleTag}
              </p>
              <h3 className="mt-1.5 text-2xl font-bold text-slate-950">
                {activeRole.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {activeRole.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeRole.actions.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                {activeRole.previewRows.map((row) => (
                  <div
                    key={row.title}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-950">
                        {row.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {row.detail}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
