"use client";

import {
  FileCheck2,
  FolderLock,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";

const SECURITY_ICONS = [
  ShieldCheck,
  KeyRound,
  FolderLock,
  UserCheck,
  Lock,
  FileCheck2,
] as const;

export function SecurityArchitectureSection() {
  const { copy } = useMarketingLocale();
  const s = copy.security;

  return (
    <section
      id="architecture"
      className="bg-grid-dark relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            {s.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {s.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {s.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item, idx) => {
            const Icon = SECURITY_ICONS[idx] ?? ShieldCheck;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-6 backdrop-blur-xs"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
