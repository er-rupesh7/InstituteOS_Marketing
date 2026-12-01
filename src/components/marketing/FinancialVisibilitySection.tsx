"use client";

import { Check, CheckCircle2, Clock } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function FinancialVisibilitySection() {
  const { copy } = useMarketingLocale();
  const fin = copy.finance;

  return (
    <section
      id="financial-visibility"
      className="bg-grid-dark relative overflow-hidden bg-[#090E1A] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
              {fin.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
              {fin.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {fin.subheading}
            </p>
            <ul className="mt-6 space-y-3">
              {fin.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Large Financial Dashboard UI */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950 px-5 py-3.5">
                <span className="text-xs font-semibold text-white">
                  {fin.windowTitle}
                </span>
                <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                  {copy.common.sampleDataBadge}
                </span>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="grid gap-3 sm:grid-cols-3">
                  {fin.cards.map((card, i) => (
                    <div
                      key={card.label}
                      className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
                    >
                      <p className="text-[11px] text-slate-400">{card.label}</p>
                      <p
                        className={cn(
                          "mt-1 text-xl font-bold",
                          i === 1 ? "text-amber-300" : "text-white",
                        )}
                      >
                        {card.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {card.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Paid vs Pending Chart */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-200">
                      {fin.chartTitle}
                    </p>
                    <div className="flex gap-4 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" />
                        {fin.paidLegend}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" />
                        {fin.pendingLegend}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex h-32 items-end justify-between gap-3">
                    {fin.months.map((m) => (
                      <div
                        key={m.label}
                        className="flex flex-1 flex-col items-center gap-1.5"
                      >
                        <div className="flex h-24 w-full items-end justify-center gap-1.5">
                          <div
                            className="w-3.5 rounded-t bg-emerald-500"
                            style={{ height: `${m.paid}%` }}
                          />
                          <div
                            className="w-3.5 rounded-t bg-amber-400/90"
                            style={{ height: `${m.pending}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment Verification Queue */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-xs font-semibold text-slate-200">
                    {fin.queueTitle}
                  </p>
                  <div className="mt-3 divide-y divide-slate-800 text-xs">
                    {fin.queueRows.map((row) => {
                      const isPending =
                        row.status.includes("Pending") ||
                        row.status.includes("बाकी");
                      return (
                        <div
                          key={row.ref}
                          className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                        >
                          <div>
                            <p className="font-semibold text-white">
                              {row.student}{" "}
                              <span className="font-normal text-slate-400">
                                · {row.installment}
                              </span>
                            </p>
                            <p className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                              {row.ref}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-white">
                              {row.amount}
                            </span>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                                isPending
                                  ? "bg-amber-500/15 text-amber-300"
                                  : "bg-emerald-500/15 text-emerald-300",
                              )}
                            >
                              {isPending ? (
                                <Clock className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <CheckCircle2
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              )}
                              {row.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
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
