"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  MessageSquareQuote,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function ParentStudentSection() {
  const { copy } = useMarketingLocale();
  const ps = copy.parentStudent;
  const [view, setView] = useState<"parent" | "student">("parent");

  return (
    <section
      id="parent-student"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Story + Photograph */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {ps.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {ps.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {ps.subheading}
            </p>

            <div className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/parent-student.jpg"
                  alt={ps.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 text-xs font-medium text-white">
                  <HeartHandshake
                    className="h-4 w-4 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <span>{ps.photoCaption}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Parent & Student Screen Preview */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
                <div
                  role="tablist"
                  aria-label={ps.eyebrow}
                  className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === "parent"}
                    onClick={() => setView("parent")}
                    className={cn(
                      "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-indigo-600",
                      view === "parent"
                        ? "bg-white text-slate-950 shadow-xs"
                        : "text-slate-600 hover:text-slate-950",
                    )}
                  >
                    {ps.parentTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === "student"}
                    onClick={() => setView("student")}
                    className={cn(
                      "cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-indigo-600",
                      view === "student"
                        ? "bg-white text-slate-950 shadow-xs"
                        : "text-slate-600 hover:text-slate-950",
                    )}
                  >
                    {ps.studentTab}
                  </button>
                </div>

                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                  {copy.common.sampleDataBadge}
                </span>
              </div>

              {view === "parent" ? (
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4">
                    <div>
                      <p className="text-base font-bold text-slate-950">
                        {ps.parentScreen.header}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {ps.parentScreen.sub}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      {ps.parentScreen.attendanceSummary}
                    </span>
                  </div>

                  {/* Weekly Attendance Strip */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-bold text-slate-900">
                      {ps.parentScreen.attendanceLabel}
                    </p>
                    <div className="mt-3 grid grid-cols-6 gap-2">
                      {ps.parentScreen.days.map((d) => (
                        <div
                          key={d.day}
                          className={cn(
                            "rounded-lg border p-2 text-center",
                            d.status === "P"
                              ? "border-emerald-200 bg-emerald-50/70"
                              : "border-amber-200 bg-amber-50",
                          )}
                        >
                          <p className="text-[11px] font-medium text-slate-600">
                            {d.day}
                          </p>
                          <p
                            className={cn(
                              "mt-0.5 text-xs font-bold",
                              d.status === "P"
                                ? "text-emerald-700"
                                : "text-amber-700",
                            )}
                          >
                            {d.status}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Marks + Teacher Remark */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <p className="text-xs font-bold text-slate-900">
                        {ps.parentScreen.marksTitle}
                      </p>
                      <div className="mt-3 space-y-2.5">
                        {ps.parentScreen.marks.map((m) => (
                          <div
                            key={m.exam}
                            className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-slate-900">
                                {m.exam}
                              </p>
                              <p className="text-[11px] text-emerald-700">
                                {m.trend}
                              </p>
                            </div>
                            <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs font-bold text-slate-950">
                              {m.score}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-800">
                        <MessageSquareQuote
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        {ps.parentScreen.remarkTitle}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-800">
                        {ps.parentScreen.remarkQuote}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold text-indigo-700">
                        — {ps.parentScreen.remarkBy}
                      </p>
                    </div>
                  </div>

                  {/* Homework + Verified Fee Receipts */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <p className="text-xs font-bold text-slate-900">
                        {ps.parentScreen.homeworkTitle}
                      </p>
                      <div className="mt-2.5 space-y-2">
                        {ps.parentScreen.homeworks.map((hw) => (
                          <div
                            key={hw.name}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-slate-700">{hw.name}</span>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                              {hw.state}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                        <CreditCard className="h-4 w-4" aria-hidden="true" />
                        {ps.parentScreen.feeTitle}
                      </div>
                      <p className="mt-2 text-sm font-bold text-slate-950">
                        {ps.parentScreen.feeDetail}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {ps.parentScreen.feePaid}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="text-base font-bold text-slate-950">
                        {ps.studentScreen.header}
                      </p>
                    </div>
                    <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {ps.studentScreen.badge}
                    </span>
                  </div>

                  {/* Assigned Exam Card */}
                  <div className="rounded-xl border border-indigo-200 bg-indigo-600 p-4 text-white">
                    <p className="text-[11px] font-semibold text-indigo-100 uppercase">
                      {ps.studentScreen.examCardTitle}
                    </p>
                    <p className="mt-1 text-base font-bold">
                      {ps.studentScreen.examCardName}
                    </p>
                    <p className="mt-1 text-xs text-indigo-100">
                      {ps.studentScreen.examCardMeta}
                    </p>
                  </div>

                  {/* Subject Progress Bars */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-bold text-slate-900">
                      {ps.studentScreen.progressTitle}
                    </p>
                    <div className="mt-3 space-y-3">
                      {ps.studentScreen.scores.map((s) => (
                        <div key={s.label}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-800">
                              {s.label}
                            </span>
                            <span className="font-[family-name:var(--font-mono)] font-bold text-indigo-700">
                              {s.pct}%
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-indigo-600"
                              style={{ width: `${s.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Daily Practice + Study Plan */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <p className="text-xs font-bold text-slate-900">
                        {ps.studentScreen.practiceTitle}
                      </p>
                      <div className="mt-2.5 space-y-2">
                        {ps.studentScreen.practices.map((pr) => (
                          <div
                            key={pr.name}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-slate-700">{pr.name}</span>
                            <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                              {pr.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <ClipboardCheck
                          className="h-4 w-4 text-indigo-600"
                          aria-hidden="true"
                        />
                        {ps.studentScreen.noteTitle}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {ps.studentScreen.noteText}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
