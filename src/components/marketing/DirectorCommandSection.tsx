"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function DirectorCommandSection() {
  const { copy } = useMarketingLocale();
  const dc = copy.directorCommand;
  const [activeId, setActiveId] = useState(dc.tabs[0]!.id);
  const currentTab = dc.tabs.find((t) => t.id === activeId) ?? dc.tabs[0]!;

  return (
    <section
      id="director-command"
      className="border-b border-slate-200 bg-[#F4F5F7] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {dc.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {dc.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {dc.subheading}
            </p>
          </div>

          <ul className="space-y-2.5 lg:col-span-5">
            {dc.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Large Interactive Director Command Window */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          <div
            role="tablist"
            aria-label={dc.eyebrow}
            className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 pt-3"
          >
            {dc.tabs.map((tab) => {
              const selected = tab.id === currentTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "min-h-11 shrink-0 cursor-pointer rounded-t-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600",
                    selected
                      ? "bg-white text-indigo-700"
                      : "text-slate-600 hover:text-slate-950",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-12 lg:items-center lg:p-8">
            {/* Operational Callout */}
            <div className="lg:col-span-4">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-semibold text-indigo-700">
                {copy.common.sampleDataBadge}
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-950">
                {currentTab.calloutTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {currentTab.calloutDetail}
              </p>
              <p className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {dc.photoCaption}
              </p>
            </div>

            {/* Live Table UI Preview */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <div className="divide-y divide-slate-200 bg-white">
                  {currentTab.rows.map((row) => (
                    <div
                      key={row.col1}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-slate-950">
                          {row.col1}
                        </p>
                        <p className="text-xs text-slate-500">{row.col2}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-slate-700">
                          {row.col3}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-indigo-700">
                          {row.badge}
                        </span>
                      </div>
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
