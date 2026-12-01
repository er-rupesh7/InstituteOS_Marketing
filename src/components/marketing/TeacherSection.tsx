"use client";

import Image from "next/image";
import { BookOpenCheck, Check, CheckCircle2, FileText } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";

export function TeacherSection() {
  const { copy } = useMarketingLocale();
  const t = copy.teacher;

  return (
    <section
      id="teacher-workspace"
      className="border-b border-slate-200 bg-[#F4F5F7] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Teacher Workspace Browser Card */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <span className="text-xs font-bold text-slate-900">
                  {t.windowTitle}
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                  {copy.common.sampleDataBadge}
                </span>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                {/* Assigned Batches Pills */}
                <div className="flex flex-wrap gap-2">
                  {t.batches.map((batch, idx) => (
                    <span
                      key={batch}
                      className={
                        idx === 0
                          ? "rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white"
                          : "rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                      }
                    >
                      {batch}
                    </span>
                  ))}
                </div>

                {/* Attendance Register + Homework/DPP Split */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <p className="text-xs font-bold text-slate-900">
                      {t.attendanceTitle}
                    </p>
                    <div className="mt-3 space-y-2">
                      {t.attendanceList.map((row) => {
                        const isPresent =
                          row.status === "Present" ||
                          row.status === "उपस्थित";
                        return (
                          <div
                            key={row.name}
                            className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 shadow-2xs"
                          >
                            <span className="text-xs font-semibold text-slate-900">
                              {row.name}
                            </span>
                            <span
                              className={
                                isPresent
                                  ? "inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700"
                                  : "rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700"
                              }
                            >
                              {isPresent ? (
                                <CheckCircle2
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              ) : null}
                              {row.status}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-800">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        {t.dppTitle}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-800">
                        {t.dppSummary}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <BookOpenCheck
                          className="h-4 w-4 text-emerald-600"
                          aria-hidden="true"
                        />
                        {t.remedialTitle}
                      </div>
                      <div className="mt-2.5 space-y-2">
                        {t.remedialRows.map((item) => (
                          <div
                            key={item.name}
                            className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900">
                                {item.name}
                              </span>
                              <span className="text-[10px] font-semibold text-amber-700">
                                {item.gap}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-600">
                              {item.plan}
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

          {/* Editorial Teacher Photo + Copy */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {t.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.subheading}
            </p>

            <ul className="mt-5 space-y-2.5">
              {t.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/teacher-classroom.jpg"
                  alt={t.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
                <p className="absolute inset-x-4 bottom-4 text-xs font-medium text-white">
                  {t.photoCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
