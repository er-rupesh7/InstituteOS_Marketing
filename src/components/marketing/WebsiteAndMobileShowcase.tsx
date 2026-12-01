"use client";

import { useState } from "react";
import { Globe, Smartphone, CheckCircle2, Palette, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const THEMES = [
  {
    id: "indigo",
    name: "Royal Indigo",
    institute: "Apex Science Academy",
    slug: "apex-science",
    hex: "#4338ca",
    bgClass: "bg-indigo-600",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    id: "emerald",
    name: "Forest Emerald",
    institute: "Sankalp Medical Prep",
    slug: "sankalp-neet",
    hex: "#047857",
    bgClass: "bg-emerald-700",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "slate",
    name: "Obsidian Executive",
    institute: "Vanguard UPSC Center",
    slug: "vanguard-ias",
    hex: "#0f172a",
    bgClass: "bg-slate-900",
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
  },
] as const;

export function WebsiteAndMobileShowcase() {
  const [selectedThemeId, setSelectedThemeId] = useState<string>("indigo");
  const theme = THEMES.find((t) => t.id === selectedThemeId) ?? THEMES[0]!;

  return (
    <section id="website-builder" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* White-Label Institute Website Builder */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              White-Label Institute Website Builder
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Your own branded institute microsite &amp; custom domain—auto-synced with admissions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Publish courses, faculty profiles, announcements, and consent-verified
              topper highlights from a versioned CMS. Every enquiry flows straight into
              your admissions pipeline.
            </p>

            {/* Theme switcher */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                Preview Theme:
              </span>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={t.id === theme.id}
                  onClick={() => setSelectedThemeId(t.id)}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600",
                    t.id === theme.id
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                  )}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: t.hex }}
                  />
                  {t.name}
                </button>
              ))}
            </div>

            {/* Live Browser Preview */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-lg shadow-slate-900/5">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                <span className="font-[family-name:var(--font-mono)] text-xs text-slate-500">
                  https://{theme.slug}.instituteos.app
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Versioned CMS · Draft &amp; Publish
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className={cn("rounded-2xl p-6 text-white transition-colors", theme.bgClass)}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-bold tracking-tight">
                      {theme.institute}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium">
                      Admissions Open · 2026–27
                    </span>
                  </div>
                  <p className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
                    Structured Classroom &amp; Online Coaching
                  </p>
                  <p className="mt-1.5 max-w-lg text-xs text-white/85 sm:text-sm">
                    Live batch schedules, faculty directory, consent-verified results,
                    and direct admission enquiry tracking.
                  </p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      title: "Course Catalog",
                      desc: "Target exam, eligibility & batch timings",
                    },
                    {
                      title: "Faculty Showcase",
                      desc: "Subject specialties & experience bios",
                    },
                    {
                      title: "Consent-Gated Toppers",
                      desc: "DB constraint requires guardian consent",
                    },
                  ].map((block) => (
                    <div
                      key={block.title}
                      className="rounded-xl border border-slate-200 bg-white p-3.5"
                    >
                      <p className="text-xs font-bold text-slate-900">{block.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        {block.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile App Experience */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-cyan-300">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile-First Web &amp; Installable PWA Experience
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">
                Engineered for 360px phones—on campus and at home
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                No mandatory app store friction for parents or students. Every portal
                runs cleanly on mobile browsers with touch-sized controls and
                installable home-screen manifest support.
              </p>

              {/* Smartphone Frame */}
              <div className="mx-auto mt-6 max-w-[300px] rounded-[2rem] border-4 border-slate-800 bg-slate-900 p-3.5 shadow-xl">
                <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-700" />
                <div className="space-y-3 rounded-2xl bg-white p-3.5 text-slate-950">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500">
                        Parent &amp; Student Mobile View
                      </p>
                      <p className="text-sm font-bold text-slate-950">
                        Today&apos;s Snapshot
                      </p>
                    </div>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Morning Batch Attendance
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Marked Present · Physics Session
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Remedial Practice &amp; DPP
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-900">
                      Kinematics Drill Sheet Due Tonight
                    </p>
                  </div>

                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
                    <p className="text-[11px] font-medium text-indigo-700">
                      Fee Installment Status
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-950">
                      Submit UPI UTR or Download Receipt
                    </p>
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
