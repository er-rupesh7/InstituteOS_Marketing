"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Layers, Menu, X } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

function LanguageSwitcher() {
  const { locale, setLocale, copy } = useMarketingLocale();

  return (
    <div
      role="group"
      aria-label={copy.common.languageLabel}
      className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100/90 p-0.5"
    >
      <Globe
        className="ml-2 hidden h-3.5 w-3.5 text-slate-500 sm:block"
        aria-hidden="true"
      />
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={cn(
          "min-h-8 cursor-pointer rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600",
          locale === "en"
            ? "bg-white text-slate-950 shadow-xs"
            : "text-slate-600 hover:text-slate-950",
        )}
      >
        English
      </button>
      <button
        type="button"
        aria-pressed={locale === "hi"}
        onClick={() => setLocale("hi")}
        className={cn(
          "min-h-8 cursor-pointer rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600",
          locale === "hi"
            ? "bg-white text-slate-950 shadow-xs"
            : "text-slate-600 hover:text-slate-950",
        )}
      >
        हिन्दी
      </button>
    </div>
  );
}

export function SiteHeader({
  instituteAppUrl,
}: {
  instituteAppUrl: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { copy } = useMarketingLocale();

  const navLinks = [
    { href: "#director-command", label: copy.nav.command },
    { href: "#connected-roles", label: copy.nav.connected },
    { href: "#financial-visibility", label: copy.nav.finance },
    { href: "#pricing", label: copy.nav.pricing },
    { href: "#faq", label: copy.nav.faqs },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          aria-label="InstituteOS Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white shadow-xs">
            <Layers className="h-5 w-5 text-indigo-400" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-slate-950">
              InstituteOS
            </span>
            <span className="hidden text-[10px] font-medium text-slate-500 sm:block">
              {copy.common.brandSubtitle}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={instituteAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {copy.common.instituteLogin}
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </a>
            <a
              href="#demo"
              className="inline-flex min-h-10 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {copy.common.scheduleDemo}
            </a>
          </div>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-primary-nav"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={instituteAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800"
            >
              {copy.common.instituteLogin}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#demo"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white"
            >
              {copy.common.scheduleDemo}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
