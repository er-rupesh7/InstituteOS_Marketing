"use client";

import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { HeroWorkspacePreview } from "@/components/marketing/HeroWorkspacePreview";

export function HeroSection() {
  const { copy } = useMarketingLocale();

  return (
    <section className="bg-grid-architectural relative overflow-hidden border-b border-slate-200 bg-white pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="animate-reveal-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.hero.badge}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              {copy.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {copy.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#demo"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {copy.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#portals"
                className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-600 sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{copy.hero.trustPoints[0]}</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <span>{copy.hero.trustPoints[1]}</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{copy.hero.trustPoints[2]}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroWorkspacePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
