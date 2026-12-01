"use client";

import { useRef, useState } from "react";
import {
  Building2,
  Check,
  GraduationCap,
  HeartHandshake,
  Presentation,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

const PORTAL_ICONS: Record<string, typeof Building2> = {
  director: Building2,
  teacher: Presentation,
  student: GraduationCap,
  parent: HeartHandshake,
};

export function PortalsShowcase() {
  const [selectedId, setSelectedId] = useState<string>("director");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { copy } = useMarketingLocale();
  const portals = copy.portals.items;

  const selectedPortal =
    portals.find((p) => p.id === selectedId) ?? portals[0]!;

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % portals.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + portals.length) % portals.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = portals.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextPortal = portals[nextIndex];
    if (nextPortal) {
      setSelectedId(nextPortal.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section id="portals" className="border-y border-slate-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
            {copy.portals.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {copy.portals.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {copy.portals.subheading}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={copy.portals.eyebrow}
          className="mt-10 flex gap-2 overflow-x-auto border-b border-slate-200 pb-px"
        >
          {portals.map((portal, idx) => {
            const Icon = PORTAL_ICONS[portal.id] ?? Building2;
            const isSelected = portal.id === selectedId;
            return (
              <button
                key={portal.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`portal-tab-${portal.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(portal.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "flex min-h-12 shrink-0 cursor-pointer items-center gap-2 rounded-t-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-600",
                  isSelected
                    ? "bg-indigo-50/70 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {portal.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {portals.map((portal) => {
            const isSelected = portal.id === selectedPortal.id;
            const Icon = PORTAL_ICONS[portal.id] ?? Building2;
            return (
              <div
                key={portal.id}
                role="tabpanel"
                aria-labelledby={`portal-tab-${portal.id}`}
                hidden={!isSelected}
                tabIndex={isSelected ? 0 : undefined}
              >
                <div className="grid gap-8 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {portal.roleBadge}
                    </div>
                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      {portal.headline}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {portal.description}
                    </p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {portal.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <span className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                          {portal.panelHeader}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          {copy.portals.statusTag}
                        </span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {portal.mockRows.map((row) => (
                          <div
                            key={row.title}
                            className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-sm font-semibold text-slate-950">
                                  {row.title}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-600">
                                  {row.detail}
                                </p>
                              </div>
                              <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                                {row.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
