"use client";

import { useEffect, useState } from "react";
import { Pause, Play, ArrowRight } from "lucide-react";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { cn } from "@/lib/utils/cn";

export function InstituteStoryTimeline() {
  const { copy } = useMarketingLocale();
  const wf = copy.workflow;

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % wf.steps.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoPlay, wf.steps.length]);

  const activeStep = wf.steps[activeIndex] ?? wf.steps[0]!;

  return (
    <section
      id="workflow"
      className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {wf.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {wf.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600">{wf.subheading}</p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 shadow-xs hover:bg-slate-50"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                {wf.pauseLabel}
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                {wf.playLabel}
              </>
            )}
          </button>
        </div>

        {/* Active Step Spotlight Banner */}
        <div className="mt-8 rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-[family-name:var(--font-mono)] text-sm font-bold text-white">
                {activeStep.stepNumber}
              </span>
              <div>
                <span className="text-[11px] font-bold tracking-wide text-indigo-600 uppercase">
                  {activeStep.actor}
                </span>
                <h3 className="text-lg font-bold text-slate-950">
                  {activeStep.title}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % wf.steps.length)
              }
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-slate-100 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              {wf.steps[(activeIndex + 1) % wf.steps.length]?.stepNumber}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {activeStep.detail}
          </p>
        </div>

        {/* 10 Connected Workflow Cards */}
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {wf.steps.map((step, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <li key={step.stepNumber}>
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(idx);
                  }}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cn(
                    "flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-indigo-600",
                    isCurrent
                      ? "border-indigo-600 bg-indigo-50/70 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-[family-name:var(--font-mono)] text-xs font-bold",
                          isCurrent ? "text-indigo-700" : "text-slate-400",
                        )}
                      >
                        {step.stepNumber}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                        {step.actor}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-bold text-slate-950">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {step.detail}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
