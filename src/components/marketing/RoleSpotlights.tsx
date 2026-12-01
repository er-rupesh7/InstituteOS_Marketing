"use client";

import {
  Building2,
  Check,
  GraduationCap,
  HeartHandshake,
  Presentation,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";

export function RoleSpotlights() {
  const { copy } = useMarketingLocale();
  const sp = copy.spotlights;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
            {sp.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {sp.heading}
          </h2>
        </div>

        {/* A. Director's Complete Control */}
        <div
          id="director-experience"
          className="grid gap-8 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              {sp.director.badge}
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {sp.director.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {sp.director.subtitle}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {sp.director.groups.map((grp) => (
              <div
                key={grp.heading}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-950">
                    {grp.heading}
                  </h4>
                  {grp.planned ? (
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      {copy.common.plannedBadge}
                    </span>
                  ) : null}
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                  {grp.points.map((pt) => (
                    <li key={pt.text} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>
                        {pt.text}
                        {pt.planned && !grp.planned ? (
                          <span className="ml-1.5 inline-block rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                            {copy.common.plannedBadge}
                          </span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* B. Parent's Child Tracking + C. Student's Learning & Competition */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div
            id="parent-experience"
            className="rounded-3xl border border-emerald-200/80 bg-emerald-50/40 p-6 sm:p-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              {sp.parent.badge}
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
              {sp.parent.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-emerald-800">
              {sp.parent.quote}
            </p>
            <div className="mt-6 space-y-4">
              {sp.parent.groups.map((g) => (
                <div
                  key={g.heading}
                  className="rounded-2xl border border-emerald-200/70 bg-white p-4"
                >
                  <h4 className="text-sm font-bold text-slate-950">
                    {g.heading}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                    {g.points.map((pt) => (
                      <li key={pt.text} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{pt.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            id="student-experience"
            className="rounded-3xl border border-cyan-200/80 bg-cyan-50/40 p-6 sm:p-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-3 py-1 text-xs font-semibold text-cyan-800">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              {sp.student.badge}
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
              {sp.student.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-cyan-900">
              {sp.student.quote}
            </p>
            <div className="mt-6 space-y-4">
              {sp.student.groups.map((g) => (
                <div
                  key={g.heading}
                  className="rounded-2xl border border-cyan-200/70 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-950">
                      {g.heading}
                    </h4>
                    {g.planned ? (
                      <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                        {copy.common.plannedBadge}
                      </span>
                    ) : null}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                    {g.points.map((pt) => (
                      <li key={pt.text} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-700"
                          aria-hidden="true"
                        />
                        <span>
                          {pt.text}
                          {pt.planned ? (
                            <span className="ml-1.5 inline-block rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                              {copy.common.plannedBadge}
                            </span>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* D. Teacher's Daily Workflow */}
        <div
          id="teacher-experience"
          className="grid gap-8 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              {sp.teacher.badge}
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              {sp.teacher.title}
            </h3>
            <p className="mt-3 text-sm font-medium text-indigo-300">
              {sp.teacher.quote}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {sp.teacher.points.map((pt) => (
              <div
                key={pt.text}
                className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-900/90 p-4 text-sm text-slate-200"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>
                  {pt.text}
                  {pt.planned ? (
                    <span className="ml-1.5 inline-block rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                      {copy.common.plannedBadge}
                    </span>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
