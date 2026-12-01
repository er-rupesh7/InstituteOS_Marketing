"use client";

import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, Layers } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";

export function HeroSection() {
  const { copy } = useMarketingLocale();
  const h = copy.hero;

  return (
    <section className="bg-grid-architectural relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Copy + Director Portrait Split */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="animate-reveal-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {h.badge}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {h.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {h.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#demo"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {h.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#director-command"
                className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {h.secondaryCta}
              </a>
            </div>
          </div>

          {/* Editorial Director Portrait */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/director-office.jpg"
                  alt={h.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-sm font-bold">{h.photoCaptionTitle}</p>
                    <p className="text-xs text-slate-200">
                      {h.photoCaptionSub}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur-xs">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    InstituteOS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Large Product-Led Director Browser Composition */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-950 p-2 shadow-2xl shadow-slate-900/15 sm:p-3">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="ml-2 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                  {h.browserTitle}
                </span>
              </div>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                {copy.common.sampleDataBadge}
              </span>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Realistic Product Sidebar */}
              <div className="hidden border-r border-slate-800 bg-slate-950/70 p-4 lg:col-span-3 lg:block">
                <div className="space-y-1">
                  {h.sidebarItems.map((item, i) => (
                    <div
                      key={item}
                      className={
                        i === 0
                          ? "rounded-lg bg-indigo-600/20 px-3 py-2 text-xs font-semibold text-indigo-300"
                          : "rounded-lg px-3 py-2 text-xs font-medium text-slate-400"
                      }
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dashboard Main Area */}
              <div className="space-y-4 p-4 sm:p-6 lg:col-span-9">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {h.kpis.map((k) => (
                    <div
                      key={k.label}
                      className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5"
                    >
                      <p className="text-[11px] text-slate-400">{k.label}</p>
                      <p className="mt-1 text-xl font-bold text-white">
                        {k.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-emerald-400">
                        {k.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-12">
                  {/* Visual Revenue Chart */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 lg:col-span-7">
                    <p className="text-xs font-semibold text-slate-200">
                      {h.chartTitle}
                    </p>
                    <div className="mt-4 flex h-36 items-end justify-between gap-3">
                      {h.chartMonths.map((m) => (
                        <div
                          key={m.label}
                          className="flex flex-1 flex-col items-center gap-2"
                        >
                          <div className="flex h-28 w-full items-end justify-center rounded-lg bg-slate-900/70 px-2 pb-1.5">
                            <div
                              className="w-full max-w-8 rounded-t-md bg-gradient-to-t from-indigo-600 to-cyan-400"
                              style={{ height: `${m.value}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Operational Feed */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 lg:col-span-5">
                    <p className="text-xs font-semibold text-slate-200">
                      {h.feedTitle}
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {h.feedRows.map((row) => (
                        <div
                          key={row.detail}
                          className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-emerald-400"
                                aria-hidden="true"
                              />
                              {row.actor}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {row.time}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-300">
                            {row.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
