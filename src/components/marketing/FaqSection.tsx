"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { copy } = useMarketingLocale();
  const faq = copy.faq;

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
            {faq.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {faq.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            {faq.subheading}
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-slate-50/50">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="px-6 py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-indigo-600"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-500 transition-transform",
                      isOpen ? "rotate-180 text-indigo-600" : "",
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-answer-${idx}`}
                  hidden={!isOpen}
                  className="mt-3 text-sm leading-relaxed text-slate-600"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
