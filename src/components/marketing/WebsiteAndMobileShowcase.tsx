"use client";

import { useState } from "react";
import { Globe, Palette, Smartphone, Sparkles } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function WebsiteAndMobileShowcase() {
  const [selectedThemeId, setSelectedThemeId] = useState<string>("indigo");
  const { copy } = useMarketingLocale();
  const w = copy.websiteAndMobile;
  const theme = w.themes.find((t) => t.id === selectedThemeId) ?? w.themes[0]!;

  return (
    <section
      id="website-builder"
      className="border-b border-slate-200 bg-[#F4F5F7] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {w.websiteBadge}
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {w.websiteHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {w.websiteDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              {w.previewThemeLabel}
            </span>
            {w.themes.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === theme.id}
                onClick={() => setSelectedThemeId(t.id)}
                className={cn(
                  "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600",
                  t.id === theme.id
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: t.hex }}
                />
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dual Desktop Website + Live Mobile Mirror */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Desktop Branded Website */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-slate-500">
                    https://{theme.slug}.instituteos.app
                  </span>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  {w.liveTag}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div
                  className={cn(
                    "rounded-2xl p-6 text-white transition-colors sm:p-7",
                    theme.bgClass,
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-bold tracking-tight">
                      {theme.institute}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium">
                      {theme.admissionsTag}
                    </span>
                  </div>
                  <p className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
                    {theme.heroTitle}
                  </p>
                  <p className="mt-1.5 max-w-lg text-xs text-white/85 sm:text-sm">
                    {theme.heroSubtitle}
                  </p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {w.websiteBlocks.map((block) => (
                    <div
                      key={block.title}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <p className="text-xs font-bold text-slate-900">
                        {block.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        {block.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Responsive Preview of Same Branded Institute Site */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-[#090E1A] p-6 text-white shadow-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-cyan-300">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                {w.mobileLabel}
              </div>

              <div className="mx-auto mt-5 max-w-[270px] rounded-[2rem] border-4 border-slate-800 bg-slate-900 p-3 shadow-2xl">
                <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-slate-700" />
                <div className="space-y-3 rounded-2xl bg-white p-3 text-slate-950">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-bold text-slate-900">
                      {theme.institute}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div
                    className={cn(
                      "rounded-xl p-3.5 text-white transition-colors",
                      theme.bgClass,
                    )}
                  >
                    <p className="text-[10px] font-medium text-white/85">
                      {theme.admissionsTag}
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug">
                      {theme.heroTitle}
                    </p>
                  </div>

                  {w.websiteBlocks.slice(0, 2).map((block) => (
                    <div
                      key={block.title}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                    >
                      <p className="text-[11px] font-bold text-slate-900">
                        {block.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-600">
                        {block.desc}
                      </p>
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
