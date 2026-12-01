import {
  Award,
  BarChart3,
  BookOpenCheck,
  CalendarCheck2,
  ClipboardList,
  CreditCard,
  Layers3,
  Sparkles,
} from "lucide-react";

const MODULES = [
  {
    icon: Layers3,
    title: "Complete Institute Management",
    tag: "Core Operations",
    description:
      "Unify multi-branch campuses, academic sessions, subjects, staff roles, and audit trails inside one structured workspace.",
  },
  {
    icon: ClipboardList,
    title: "Admissions & Enquiry CRM",
    tag: "Growth Pipeline",
    description:
      "Capture enquiries from your public microsite with unique tracking codes, counsellor follow-ups, test scheduling, and one-click enrollment.",
  },
  {
    icon: CalendarCheck2,
    title: "Attendance & Batch Management",
    tag: "Daily Discipline",
    description:
      "Organize cohorts across morning, evening, and repeater batches with fast session attendance logging and instant parent visibility.",
  },
  {
    icon: BookOpenCheck,
    title: "Online Tests & Proctoring",
    tag: "Exam Integrity",
    description:
      "Run timed assessments with isolated server-side answer keys, private proctoring snapshot buckets, and automated tab-switch logging.",
  },
  {
    icon: BarChart3,
    title: "Student Performance Analytics",
    tag: "Diagnostic Insight",
    description:
      "Break down scores by subject and topic accuracy, track longitudinal mock test trends, and surface intervention priorities early.",
  },
  {
    icon: Sparkles,
    title: "Scholarships & Remedial Learning",
    tag: "Adaptive Leveling",
    description:
      "Assign A+ through D placement bands from versioned policies, generate merit scholarship slabs, and prescribe weak-topic remedial plans.",
  },
  {
    icon: CreditCard,
    title: "Fees & Payment Management",
    tag: "Zero-Markup Ledger",
    description:
      "Configure installment plans, accept direct UPI / bank transfers or cash, prevent duplicate UTR submissions, and issue verified receipts.",
  },
  {
    icon: Award,
    title: "Multi-Locale Academic Readiness",
    tag: "English • हिन्दी • मराठी",
    description:
      "Serve regional families and staff seamlessly with built-in locale support across portals, login pages, and institute communication.",
  },
] as const;

export function CapabilitiesGrid() {
  return (
    <section id="platform" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              Unified Institute Infrastructure
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Built to replace spreadsheets, disconnected exam tools, and manual fee books
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Every workflow shares one PostgreSQL source of truth—so an admission test
            drives placement, scholarship slabs, batch enrollment, and fee invoices
            automatically.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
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
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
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
