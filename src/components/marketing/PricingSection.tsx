"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";
import type { SaasPlanSummary } from "@/lib/marketing/plans";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function PricingSection({ plans }: { plans: SaasPlanSummary[] }) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const { copy } = useMarketingLocale();
  const pr = copy.pricing;

  return (
    <section id="pricing" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {pr.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {pr.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600">{pr.subheading}</p>
          </div>

          <div
            role="group"
            aria-label={pr.eyebrow}
            className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={cn(
                "min-h-10 cursor-pointer rounded-lg px-4 text-xs font-semibold transition-colors",
                billing === "monthly"
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:text-slate-950",
              )}
            >
              {pr.monthlyLabel}
            </button>
            <button
              type="button"
              aria-pressed={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={cn(
                "min-h-10 cursor-pointer rounded-lg px-4 text-xs font-semibold transition-colors",
                billing === "yearly"
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:text-slate-950",
              )}
            >
              {pr.yearlyLabel}
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const isHighlighted = plan.code === "growth";
            const price =
              billing === "monthly" ? plan.priceMonthlyInr : plan.priceYearlyInr;
            const proctoring = Boolean(plan.features.proctoring);
            const customDomain = Boolean(plan.features.custom_domain);
            const multiBranch = Boolean(plan.features.multi_branch);
            const localizedName = pr.planNames[plan.code] ?? plan.name;

            return (
              <div
                key={plan.code}
                className={cn(
                  "flex flex-col justify-between rounded-3xl border bg-white p-7 shadow-xs",
                  isHighlighted
                    ? "border-indigo-600 ring-2 ring-indigo-600/15"
                    : "border-slate-200",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold tracking-tight text-slate-950">
                      {localizedName}
                    </h3>
                    {isHighlighted ? (
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700">
                        {pr.recommended}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold tracking-tight text-slate-950">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-slate-500">
                      {billing === "monthly" ? pr.perMonth : pr.perYear}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.maxStudents.toLocaleString("en-IN")}{" "}
                        {pr.upToStudents}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.maxStorageGb} {pr.storageLabel}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{pr.coreFeatures}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      {proctoring ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <Minus
                          className="h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className={proctoring ? "" : "text-slate-400"}>
                        {pr.proctoringFeature}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      {customDomain ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <Minus
                          className="h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className={customDomain ? "" : "text-slate-400"}>
                        {pr.customDomainFeature}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      {multiBranch ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <Minus
                          className="h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className={multiBranch ? "" : "text-slate-400"}>
                        {pr.multiBranchFeature}
                      </span>
                    </li>
                  </ul>
                </div>

                <a
                  href="#demo"
                  className={cn(
                    "mt-8 inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors",
                    isHighlighted
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",
                  )}
                >
                  {pr.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
