"use client";

import {
  Award,
  Bell,
  BookOpenCheck,
  Building2,
  ClipboardList,
  CreditCard,
  MapPin,
  Users,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

const MODULE_ICONS = [
  Building2,
  ClipboardList,
  Award,
  BookOpenCheck,
  CreditCard,
  Bell,
  Users,
  MapPin,
] as const;

export function CapabilitiesGrid() {
  const { copy } = useMarketingLocale();
  const c = copy.capabilities;

  return (
    <section id="platform" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {c.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {c.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            {c.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((mod, idx) => {
            const Icon = MODULE_ICONS[idx] ?? Building2;
            return (
              <article
                key={mod.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:border-indigo-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                        mod.planned
                          ? "border-amber-200 bg-amber-50 text-amber-800"
                          : "border-slate-200 bg-slate-100 text-slate-600",
                      )}
                    >
                      {mod.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold tracking-tight text-slate-950">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
