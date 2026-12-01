"use client";

import { Check, ShieldCheck } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function StaffManagementSection() {
  const { copy } = useMarketingLocale();
  const st = copy.staff;

  return (
    <section className="border-b border-slate-200 bg-[#F4F5F7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Staff Directory Window */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <span className="text-xs font-bold text-slate-900">
                  {st.windowTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {st.addButtonLabel}
                </span>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-label={st.windowTitle}
                className="overflow-x-auto"
              >
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500 uppercase">
                    <tr>
                      {st.columns.map((col) => (
                        <th key={col} className="px-4 py-3">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {st.rows.map((row) => {
                      const isInvited =
                        row.status === "Invited" || row.status === "आमंत्रित";
                      return (
                        <tr key={row.name} className="hover:bg-slate-50/70">
                          <th
                            scope="row"
                            className="px-4 py-3.5 font-semibold text-slate-950"
                          >
                            {row.name}
                          </th>
                          <td className="px-4 py-3.5">
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                              {row.role}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-slate-600">
                            {row.responsibility}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={cn(
                                "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                                isInvited
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-emerald-50 text-emerald-700",
                              )}
                            >
                              {row.branch}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {st.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {st.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {st.subheading}
            </p>
            <ul className="mt-6 space-y-3">
              {st.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
