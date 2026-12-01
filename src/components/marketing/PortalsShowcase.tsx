"use client";

import { useRef, useState } from "react";
import {
  Award,
  Building2,
  CalendarCheck2,
  Camera,
  Check,
  Clock,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageSquare,
  Presentation,
  Sparkles,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

const PORTAL_ICONS = {
  director: Building2,
  parent: HeartHandshake,
  student: GraduationCap,
  teacher: Presentation,
} as const;

export function PortalsShowcase() {
  const [selectedId, setSelectedId] = useState<
    "director" | "parent" | "student" | "teacher"
  >("director");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { copy } = useMarketingLocale();
  const portals = copy.portals.items;
  const selectedPortal =
    portals.find((p) => p.id === selectedId) ?? portals[0]!;

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    let nextIndex = index;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % portals.length;
    else if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + portals.length) % portals.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = portals.length - 1;
    else return;

    e.preventDefault();
    const nextPortal = portals[nextIndex];
    if (nextPortal) {
      setSelectedId(nextPortal.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section
      id="portals"
      className="border-b border-slate-200 bg-slate-50 py-20 sm:py-24"
    >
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

        {/* Single-row horizontal scrollable role tabs */}
        <div
          role="tablist"
          aria-label={copy.portals.eyebrow}
          className="mt-10 flex gap-2 overflow-x-auto border-b border-slate-200 pb-px"
        >
          {portals.map((portal, idx) => {
            const Icon = PORTAL_ICONS[portal.id];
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
                    ? "bg-white text-indigo-700 shadow-xs"
                    : "text-slate-600 hover:bg-white/60 hover:text-slate-950",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {portal.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          {portals.map((portal) => {
            const isSelected = portal.id === selectedPortal.id;
            const Icon = PORTAL_ICONS[portal.id];
            return (
              <div
                key={portal.id}
                role="tabpanel"
                aria-labelledby={`portal-tab-${portal.id}`}
                hidden={!isSelected}
                tabIndex={isSelected ? 0 : undefined}
              >
                <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
                  {/* Left Summary */}
                  <div className="flex flex-col justify-between lg:col-span-4">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {portal.tabLabel}
                      </div>
                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
                        {portal.coreMessage}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {portal.supportingText}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {portal.highlights.map((item) => (
                          <li
                            key={item.text}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span>
                              {item.text}{" "}
                              {item.planned ? (
                                <span className="ml-1 inline-block rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                                  {copy.common.plannedBadge}
                                </span>
                              ) : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`#${portal.id}-experience`}
                      className="mt-6 inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      {portal.screenSubtitle} →
                    </a>
                  </div>

                  {/* Right Realistic Software Screen Mockup */}
                  <div className="lg:col-span-8">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-lg">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-3">
                        <span className="text-xs font-semibold text-white">
                          {portal.screenTitle}
                        </span>
                        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                          {copy.common.sampleDataBadge}
                        </span>
                      </div>

                      {portal.id === "director" ? (
                        <DirectorMockScreen />
                      ) : portal.id === "parent" ? (
                        <ParentMockScreen />
                      ) : portal.id === "student" ? (
                        <StudentMockScreen />
                      ) : (
                        <TeacherMockScreen />
                      )}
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

function DirectorMockScreen() {
  const { copy } = useMarketingLocale();
  const m = copy.portals.directorMock;
  return (
    <div className="space-y-4 p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {m.kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-slate-800 bg-slate-900/90 p-3"
          >
            <p className="text-[11px] text-slate-400">{k.label}</p>
            <p className="mt-1 text-lg font-bold text-white">{k.value}</p>
            <p className="mt-0.5 text-[10px] text-emerald-400">{k.delta}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Fee Collection vs Pending Bar Chart */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-200">
              {m.chartTitle}
            </p>
          </div>
          <div className="mt-4 flex h-32 items-end justify-between gap-2">
            {m.chartMonths.map((col) => (
              <div
                key={col.label}
                className="flex flex-1 flex-col items-center gap-1.5"
              >
                <div className="flex h-24 w-full items-end justify-center gap-1">
                  <div
                    className="w-2.5 rounded-t bg-indigo-500 transition-all"
                    style={{ height: `${col.collected}%` }}
                  />
                  <div
                    className="w-2.5 rounded-t bg-amber-400/90 transition-all"
                    style={{ height: `${col.pending}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">{col.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-xs bg-indigo-500" />
              {m.collectedLegend}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-xs bg-amber-400" />
              {m.pendingLegend}
            </span>
          </div>
        </div>

        {/* Staff Responsibilities & Employee Attendance */}
        <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 lg:col-span-7">
          <p className="text-xs font-semibold text-slate-200">{m.staffTitle}</p>
          <div className="space-y-2">
            {m.staffRows.map((row) => (
              <div
                key={row.name}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-semibold text-white">{row.name}</p>
                  <p className="text-[11px] text-slate-400">
                    {row.role} · {row.duty}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] text-emerald-300">
                    {row.attendance}
                  </span>
                  {row.planned ? (
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
                      {copy.common.plannedBadge}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-[11px] text-amber-200">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                {m.employeeAttendanceTitle} · {copy.common.plannedBadge}
              </p>
              <p className="text-amber-100/80">{m.employeeAttendanceNote}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ParentMockScreen() {
  const { copy } = useMarketingLocale();
  const m = copy.portals.parentMock;
  return (
    <div className="space-y-4 bg-slate-50 p-4 text-slate-950 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="text-sm font-bold text-slate-950">{m.studentHeader}</p>
          <p className="text-xs text-slate-500">{m.batchLabel}</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {m.attendanceSummary}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold text-slate-800">{m.attendanceTitle}</p>
            <div className="mt-3 grid grid-cols-6 gap-2">
              {m.attendanceDays.map((d) => (
                <div
                  key={d.day}
                  className={cn(
                    "rounded-lg border py-2 text-center text-xs font-bold",
                    d.status === "P"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-red-200 bg-red-50 text-red-700",
                  )}
                >
                  <p className="text-[10px] font-medium text-slate-600">
                    {d.day}
                  </p>
                  <p className="mt-0.5">{d.status}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold text-slate-800">{m.testTitle}</p>
            <div className="mt-2.5 divide-y divide-slate-100 text-xs">
              {m.testRows.map((row) => (
                <div
                  key={row.test}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                >
                  <span className="font-medium text-slate-800">{row.test}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-950">{row.score}</span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                      {row.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
            <p className="text-xs font-bold text-indigo-900">{m.remarkTitle}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {m.remarkText}
            </p>
            <p className="mt-2 text-[11px] font-semibold text-indigo-700">
              {m.remarkAuthor}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold text-slate-800">{m.homeworkTitle}</p>
            <div className="mt-2 space-y-2 text-xs">
              {m.homeworkRows.map((hw) => (
                <div
                  key={hw.title}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-slate-700">{hw.title}</span>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                    {hw.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs">
            <p className="font-bold text-slate-900">{m.feeTitle}</p>
            <p className="mt-1 font-semibold text-amber-900">{m.feeAmount}</p>
            <p className="mt-0.5 text-[11px] text-slate-600">{m.feeStatus}</p>
            <p className="mt-2 font-semibold text-emerald-700">{m.feeAction}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentMockScreen() {
  const { copy } = useMarketingLocale();
  const m = copy.portals.studentMock;
  return (
    <div className="space-y-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
        <p className="text-sm font-bold text-white">{m.greeting}</p>
        <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
          {m.levelPill}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          {/* Score Progress Chart */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs font-semibold text-slate-200">
              {m.resultsTitle}
            </p>
            <div className="mt-3 space-y-2.5">
              {m.resultsChart.map((r) => (
                <div key={r.label} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-300">{r.label}</span>
                    <span className="font-semibold text-cyan-300">{r.pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Camera-Monitored Online Exam */}
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-cyan-300">
                <Camera className="h-4 w-4" aria-hidden="true" />
                {m.upcomingTestTitle}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {m.upcomingTestTimer}
              </span>
            </div>
            <p className="mt-2 text-sm font-bold text-white">
              {m.upcomingTestName}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-300">
              {m.upcomingTestMeta}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          {/* Homework */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs">
            <p className="font-semibold text-slate-200">{m.homeworkTitle}</p>
            <div className="mt-2.5 space-y-2">
              {m.homeworkItems.map((hw) => (
                <div
                  key={hw.task}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2"
                >
                  <span className="text-slate-200">{hw.task}</span>
                  <span className="shrink-0 text-[10px] font-semibold text-amber-300">
                    {hw.due}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Doubt Section (Planned) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-slate-200">
                <MessageSquare className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                {m.doubtTitle}
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
                {copy.common.plannedBadge}
              </span>
            </div>
            <p className="mt-2 text-slate-300">{m.doubtQuestion}</p>
            <p className="mt-1 text-[11px] text-emerald-300">{m.doubtReply}</p>
          </div>

          {/* Competition Leaderboard (Planned) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-slate-200">
                <Award className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                {m.competitionTitle}
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
                {copy.common.plannedBadge}
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              {m.competitionRows.map((row) => (
                <div
                  key={row.rank}
                  className="flex items-center justify-between rounded bg-slate-950/60 px-2.5 py-1.5"
                >
                  <span className="text-slate-200">
                    <strong className="text-amber-300">{row.rank}</strong>{" "}
                    {row.name}
                  </span>
                  <span className="font-semibold text-cyan-300">{row.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeacherMockScreen() {
  const { copy } = useMarketingLocale();
  const m = copy.portals.teacherMock;
  return (
    <div className="space-y-4 bg-slate-50 p-4 text-slate-950 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <p className="text-sm font-bold text-slate-950">{m.headerTitle}</p>
        <div className="flex flex-wrap gap-1.5">
          {m.batches.map((b, i) => (
            <span
              key={b}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                i === 0
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700",
              )}
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <CalendarCheck2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              {m.attendanceTitle}
            </span>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
              {m.attendanceAction}
            </span>
          </div>
          <div className="mt-3 divide-y divide-slate-100 text-xs">
            {m.attendanceStudents.map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between py-2"
              >
                <span className="font-medium text-slate-800">{s.name}</span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                    s.status.includes("Absent") || s.status.includes("अनुपस्थित")
                      ? "bg-red-50 text-red-700"
                      : "bg-emerald-50 text-emerald-700",
                  )}
                >
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-slate-900">
              <Sparkles className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              {m.attentionTitle}
            </p>
            <div className="mt-2.5 space-y-2">
              {m.attentionRows.map((row) => (
                <div
                  key={row.student}
                  className="rounded-lg border border-slate-200/80 bg-slate-50 p-2.5"
                >
                  <p className="font-semibold text-slate-900">{row.student}</p>
                  <p className="text-[11px] text-slate-600">{row.topic}</p>
                  <p className="mt-1 text-[11px] font-semibold text-indigo-700">
                    → {row.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
              <p className="font-bold text-slate-900">{m.homeworkTitle}</p>
              <p className="mt-1 text-[11px] text-slate-600">{m.homeworkText}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs">
              <div className="flex items-center justify-between gap-1">
                <p className="font-bold text-slate-900">{m.doubtTitle}</p>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                  {copy.common.plannedBadge}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-700">{m.doubtText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
