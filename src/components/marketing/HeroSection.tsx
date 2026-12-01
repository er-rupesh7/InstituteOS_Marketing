"use client";

import {
  ArrowRight,
  Building2,
  GraduationCap,
  HeartHandshake,
  Layers,
  Presentation,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";

const ROLE_ICONS: Record<string, typeof Building2> = {
  director: Building2,
  parent: HeartHandshake,
  student: GraduationCap,
  teacher: Presentation,
};

export function HeroSection() {
  const { copy } = useMarketingLocale();
  const h = copy.hero;

  return (
    <section className="bg-grid-architectural relative overflow-hidden border-b border-slate-200 bg-white pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-reveal-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            {h.badge}
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            {h.headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {h.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#demo"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {h.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#portals"
              className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {h.secondaryCta}
            </a>
          </div>
        </div>

        {/* 4 Connected Role Strip */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {h.roleChips.map((chip) => {
            const Icon = ROLE_ICONS[chip.id] ?? Building2;
            return (
              <a
                key={chip.id}
                href={`#${chip.id}-experience`}
                className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-indigo-300 hover:bg-white"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200 transition-colors group-hover:bg-indigo-600 group-hover:text-white group-hover:ring-indigo-600">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-950">{chip.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {chip.summary}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Connected Platform Visual */}
        <div className="mt-8 rounded-3xl border border-slate-200/90 bg-slate-950 p-3 shadow-2xl shadow-slate-900/10 sm:p-4">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="ml-2 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                  {h.previewWindowTitle}
                </span>
              </div>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                {copy.common.sampleDataBadge}
              </span>
            </div>

            <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-12">
              {/* Left KPIs */}
              <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                {h.previewSummaryMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
                  >
                    <p className="text-xs text-slate-400">{metric.label}</p>
                    <p className="mt-1.5 text-2xl font-bold tracking-tight text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-400">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right Connected Feed */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 lg:col-span-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <span className="text-xs font-semibold text-slate-200">
                    {h.previewFeedTitle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Connected
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {h.previewFeedRows.map((row) => (
                    <div
                      key={row.role}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-900/70 px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-white">
                          {row.role}:{" "}
                        </span>
                        <span className="text-slate-300">{row.text}</span>
                      </div>
                      <span className="shrink-0 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-300">
                        {row.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
