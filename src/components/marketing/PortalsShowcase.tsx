"use client";

import { useRef, useState } from "react";
import {
  Building2,
  Check,
  GraduationCap,
  HeartHandshake,
  Presentation,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface PortalSpec {
  id: string;
  label: string;
  roleBadge: string;
  headline: string;
  description: string;
  icon: typeof Building2;
  capabilities: string[];
  mockRows: { title: string; detail: string; status: string }[];
}

const PORTALS: PortalSpec[] = [
  {
    id: "director",
    label: "Director Dashboard",
    roleBadge: "Owner • Director • Management",
    headline: "Complete institutional visibility across branches, batches, and revenue.",
    description:
      "Approve merit scholarships, verify manual UPI/bank fee settlements, publish versioned website updates, and monitor admission conversion in real time.",
    icon: Building2,
    capabilities: [
      "Multi-branch academic session & batch governance",
      "Manual UPI / NEFT UTR verification & invoice ledger",
      "Scholarship policy slabs with explicit approval guardrails",
      "White-label branding, custom domains, and CMS publishing",
    ],
    mockRows: [
      {
        title: "Scholarship Approval Queue",
        detail: "Merit Gold (85%+ score) recommendation ready",
        status: "Director Sign-off",
      },
      {
        title: "Fee Verification Ledger",
        detail: "Unique UTR validation & receipt issuance",
        status: "Audit Logged",
      },
      {
        title: "Public Website Version v4",
        detail: "Courses, faculty & consented toppers published",
        status: "Live",
      },
    ],
  },
  {
    id: "teacher",
    label: "Teacher Portal",
    roleBadge: "Faculty • Academic Mentors",
    headline: "Focus faculty time on teaching, targeted DPPs, and remedial coaching.",
    description:
      "Take fast batch attendance, author tagged question banks, review proctored test analytics, and assign topic-specific practice sheets to struggling cohorts.",
    icon: Presentation,
    capabilities: [
      "One-tap batch attendance sessions & absentee visibility",
      "Question bank mapped to subjects, topics, and difficulty",
      "Daily Practice Problem (DPP) distribution & submission checks",
      "Weak-topic heatmaps & structured remedial plans",
    ],
    mockRows: [
      {
        title: "Morning Physics Batch Attendance",
        detail: "Session recorded with instant parent visibility",
        status: "Completed",
      },
      {
        title: "Electrostatics Diagnostic DPP",
        detail: "Auto-assigned to Band C & D weak-topic cohorts",
        status: "Active",
      },
      {
        title: "Proctoring Anomaly Review",
        detail: "Tab-switch timestamps surfaced for faculty check",
        status: "Verified",
      },
    ],
  },
  {
    id: "student",
    label: "Student Portal",
    roleBadge: "Learners • Exam Candidates",
    headline: "Distraction-free testing, clarity on weak topics, and structured growth.",
    description:
      "Attempt timed CBT exams with autosaved answers, inspect section-wise scorecards, track level progression (A+ to D), and practice daily DPPs.",
    icon: GraduationCap,
    capabilities: [
      "Timed CBT runner with resilient answer persistence",
      "Server-calculated results & topic-level accuracy breakdown",
      "Personalized remedial tasks from assessment gaps",
      "Transparent batch schedule & fee invoice status",
    ],
    mockRows: [
      {
        title: "All-India Mock Test · JEE Pattern",
        detail: "Server-enforced timer & isolated answer keys",
        status: "Ready",
      },
      {
        title: "Level Assignment: Band A",
        detail: "Rule-based placement with transparent policy version",
        status: "Updated",
      },
      {
        title: "Remedial Practice Queue",
        detail: "Rotational Mechanics & Organic Isomerism drills",
        status: "3 Tasks",
      },
    ],
  },
  {
    id: "parent",
    label: "Parent Portal",
    roleBadge: "Guardians • OTP Verified",
    headline: "Transparent academic progress, attendance clarity, and digital fee receipts.",
    description:
      "Parents log in securely to monitor attendance, view exam performance and level progress, submit UPI payment references, and manage minor consent records.",
    icon: HeartHandshake,
    capabilities: [
      "Mobile OTP sign-in linked strictly to verified guardian records",
      "Attendance history & upcoming assessment alerts",
      "Direct UPI / Bank transfer submission with proof upload",
      "Explicit consent controls for proctoring & result publication",
    ],
    mockRows: [
      {
        title: "Monthly Attendance Summary",
        detail: "Real-time session presence & batch schedule",
        status: "Synced",
      },
      {
        title: "Term 2 Fee Installment",
        detail: "Submit 12-digit UTR & download verified receipt",
        status: "Open",
      },
      {
        title: "Guardian Consent Record",
        detail: "Proctoring & topper publication permissions",
        status: "Recorded",
      },
    ],
  },
];

export function PortalsShowcase() {
  const [selectedId, setSelectedId] = useState<string>("director");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedPortal =
    PORTALS.find((p) => p.id === selectedId) ?? PORTALS[0]!;

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % PORTALS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + PORTALS.length) % PORTALS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = PORTALS.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextPortal = PORTALS[nextIndex];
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
            Four Role-Isolated Portals
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Every stakeholder gets a purpose-built workspace
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Strict role-based access control ensures directors, teachers, students,
            and parents only see the tools and records authorized for their role.
          </p>
        </div>

        {/* Accessible single-row horizontally scrollable tablist */}
        <div
          role="tablist"
          aria-label="InstituteOS Portals"
          className="mt-10 flex gap-2 overflow-x-auto border-b border-slate-200 pb-px"
        >
          {PORTALS.map((portal, idx) => {
            const Icon = portal.icon;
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
          {PORTALS.map((portal) => {
            const isSelected = portal.id === selectedPortal.id;
            const Icon = portal.icon;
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
                          {portal.label} Workflows
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          Role Verified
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
