import Link from "next/link";
import { Layers, ShieldCheck } from "lucide-react";

export function SiteFooter({
  instituteAppUrl,
}: {
  instituteAppUrl: string;
}) {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                InstituteOS
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Multi-tenant coaching institute operating system built for structured
              admissions, proctored assessments, adaptive leveling, fee verification,
              and white-label institute websites.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5 text-xs font-medium text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              PostgreSQL RLS Tenant Isolation • Server-Side Scoring
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#platform" className="hover:text-white">
                  Core Capabilities
                </a>
              </li>
              <li>
                <a href="#portals" className="hover:text-white">
                  Role Portals
                </a>
              </li>
              <li>
                <a href="#website-builder" className="hover:text-white">
                  White-Label Website Builder
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  SaaS Plans
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Access & Governance
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={instituteAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Open Institute Portal
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-white">
                  Security & Compliance
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-white">
                  Schedule Onboarding
                </a>
              </li>
              <li>
                <Link href="/ceo" className="text-slate-400 hover:text-white">
                  CEO Control Center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} InstituteOS Platform. All rights reserved.</p>
          <p>English • हिन्दी • मराठी Multi-Locale Ready Architecture</p>
        </div>
      </div>
    </footer>
  );
}
