"use client";

import Link from "next/link";
import { Layers, ShieldCheck } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";

export function SiteFooter({
  instituteAppUrl,
}: {
  instituteAppUrl: string;
}) {
  const { copy } = useMarketingLocale();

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
              {copy.footer.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5 text-xs font-medium text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              {copy.footer.badge}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {copy.footer.colPlatform}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#director-command" className="hover:text-white">
                  {copy.nav.command}
                </a>
              </li>
              <li>
                <a href="#connected-roles" className="hover:text-white">
                  {copy.nav.connected}
                </a>
              </li>
              <li>
                <a href="#financial-visibility" className="hover:text-white">
                  {copy.nav.finance}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  {copy.nav.pricing}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  {copy.nav.faqs}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {copy.footer.colAccess}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={instituteAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {copy.common.instituteLogin}
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-white">
                  {copy.security.eyebrow}
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-white">
                  {copy.common.scheduleDemo}
                </a>
              </li>
              <li>
                <Link href="/ceo" className="text-slate-400 hover:text-white">
                  {copy.footer.ceoLink}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {copy.footer.copyright}
          </p>
          <p>{copy.footer.localeNote}</p>
        </div>
      </div>
    </footer>
  );
}
