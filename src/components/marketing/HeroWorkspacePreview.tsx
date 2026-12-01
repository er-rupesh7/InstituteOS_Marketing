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
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

type PreviewTabId = "director" | "admissions" | "exams" | "fees";

export function HeroWorkspacePreview() {
  const [active, setActive] = useState<PreviewTabId>("director");
  const { copy } = useMarketingLocale();
  const p = copy.heroPreview;

  const tabs: { id: PreviewTabId; label: string }[] = [
    { id: "director", label: p.tabs.director },
    { id: "admissions", label: p.tabs.admissions },
    { id: "exams", label: p.tabs.exams },
    { id: "fees", label: p.tabs.fees },
  ];

  return (
    <div className="relative rounded-3xl border border-slate-200/90 bg-white p-2 shadow-2xl shadow-slate-900/10">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="ml-2 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
              {p.sampleUrl}
            </span>
          </div>
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
            {p.sampleBadge}
          </span>
        </div>

        <div
          role="tablist"
          aria-label={p.sampleBadge}
          className="flex gap-1 overflow-x-auto border-b border-slate-800 bg-slate-900/60 px-3 py-2"
        >
          {tabs.map((tab) => {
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

        <div className="p-4 sm:p-5">
          {active === "director" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">
                    {p.director.card1Label}
                  </p>
                  <p className="mt-1 text-xl font-bold text-white">
                    {p.director.card1Value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-400">
                    {p.director.card1Sub}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <p className="text-[11px] text-slate-400">
                    {p.director.card2Label}
                  </p>
                  <p className="mt-1 text-xl font-bold text-white">
                    {p.director.card2Value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-indigo-300">
                    {p.director.card2Sub}
                  </p>
                </div>
                <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3 sm:col-span-1">
                  <p className="text-[11px] text-slate-400">
                    {p.director.card3Label}
                  </p>
                  <p className="mt-1 text-xl font-bold text-white">
                    {p.director.card3Value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-amber-300">
                    {p.director.card3Sub}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    {p.director.panelTitle}
                  </span>
                  <span className="text-slate-400">{p.director.panelTag}</span>
                </div>
                <div className="space-y-2">
                  {p.director.rows.map((row) => (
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
                  {p.admissions.title}
                </span>
                <span>{p.admissions.subtitle}</span>
              </div>
              <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/80 text-xs">
                {p.admissions.rows.map((item) => (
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
                  {p.exams.title}
                </span>
                <span className="text-emerald-400">{p.exams.badge}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                  <p className="font-semibold text-white">{p.exams.card1Title}</p>
                  <p className="mt-1 text-slate-400">{p.exams.card1Desc}</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                  <p className="font-semibold text-white">{p.exams.card2Title}</p>
                  <p className="mt-1 text-slate-400">{p.exams.card2Desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-300">
                <Award className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                {p.exams.footerNote}
              </div>
            </div>
          ) : null}

          {active === "fees" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-200">
                  <CreditCard className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  {p.fees.title}
                </span>
                <span className="text-slate-400">{p.fees.badge}</span>
              </div>
              <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-300">{p.fees.row1Label}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {p.fees.row1Status}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-slate-800 pt-2">
                  <span className="text-slate-300">{p.fees.row2Label}</span>
                  <span className="shrink-0 text-amber-300">{p.fees.row2Status}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {p.fees.footerLeft}
                  </span>
                  <span>{p.fees.footerRight}</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
