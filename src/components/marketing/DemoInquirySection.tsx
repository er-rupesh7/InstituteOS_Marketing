"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { marketingDemoInquirySchema } from "@/lib/validators";
import { useMarketingLocale } from "@/components/marketing/MarketingLocaleProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type DemoFormInput = z.input<typeof marketingDemoInquirySchema>;

export function DemoInquirySection() {
  const { copy } = useMarketingLocale();
  const d = copy.demo;

  const [submitState, setSubmitState] = useState<{
    type: "success" | "error";
    serverMessage?: string;
  } | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormInput>({
    resolver: zodResolver(marketingDemoInquirySchema),
    mode: "onBlur",
    defaultValues: {
      studentBand: "200_1000",
    },
  });

  async function onSubmit(values: DemoFormInput) {
    setSubmitState(null);
    const res = await fetch("/api/marketing/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, websiteUrl: honeypot }),
    });

    const json = (await res.json().catch(() => null)) as {
      success?: boolean;
      error?: { message?: string };
    } | null;

    if (!res.ok || !json?.success) {
      setSubmitState({
        type: "error",
        serverMessage: json?.error?.message,
      });
      return;
    }

    setSubmitState({ type: "success" });
    reset({ studentBand: "200_1000" });
  }

  return (
    <section id="demo" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              {d.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950">
              {d.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {d.subheading}
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{d.bullets[0]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{d.bullets[1]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <span>{d.bullets[2]}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              aria-labelledby="demo-form-heading"
              noValidate
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8"
            >
              <h3
                id="demo-form-heading"
                className="text-lg font-bold tracking-tight text-slate-950"
              >
                {d.formTitle}
              </h3>

              {/* Honeypot field hidden from users and assistive technology */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="demo-website-url">Website URL</label>
                <input
                  id="demo-website-url"
                  name="websiteUrl"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-full-name"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    {d.labels.fullName} <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-full-name"
                    autoComplete="name"
                    placeholder={d.placeholders.fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "demo-full-name-error" : undefined
                    }
                    {...register("fullName")}
                  />
                  {errors.fullName ? (
                    <p
                      id="demo-full-name-error"
                      className="mt-1 text-xs text-red-600"
                    >
                      {d.errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-institute-name"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    {d.labels.instituteName} <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-institute-name"
                    autoComplete="organization"
                    placeholder={d.placeholders.instituteName}
                    aria-invalid={Boolean(errors.instituteName)}
                    aria-describedby={
                      errors.instituteName ? "demo-institute-error" : undefined
                    }
                    {...register("instituteName")}
                  />
                  {errors.instituteName ? (
                    <p
                      id="demo-institute-error"
                      className="mt-1 text-xs text-red-600"
                    >
                      {d.errors.instituteName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    {d.labels.email} <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder={d.placeholders.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "demo-email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p id="demo-email-error" className="mt-1 text-xs text-red-600">
                      {d.errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-phone"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    {d.labels.phone} <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder={d.placeholders.phone}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "demo-phone-error" : undefined}
                    {...register("phone")}
                  />
                  {errors.phone ? (
                    <p id="demo-phone-error" className="mt-1 text-xs text-red-600">
                      {d.errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-city"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    {d.labels.city}
                  </label>
                  <Input
                    id="demo-city"
                    autoComplete="address-level2"
                    placeholder={d.placeholders.city}
                    {...register("city")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-student-band"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    {d.labels.studentBand}
                  </label>
                  <select
                    id="demo-student-band"
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus-visible:border-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600/20 sm:text-sm"
                    {...register("studentBand")}
                  >
                    <option value="under_200">{d.studentBands.under_200}</option>
                    <option value="200_1000">{d.studentBands["200_1000"]}</option>
                    <option value="1000_5000">{d.studentBands["1000_5000"]}</option>
                    <option value="5000_plus">{d.studentBands["5000_plus"]}</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="demo-notes"
                  className="mb-1.5 block text-sm font-medium text-slate-800"
                >
                  {d.labels.notes}
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  placeholder={d.placeholders.notes}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600/20 sm:text-sm"
                  {...register("notes")}
                />
              </div>

              <div aria-live="polite" className="mt-4">
                {submitState ? (
                  <div
                    role="status"
                    className={
                      submitState.type === "success"
                        ? "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                        : "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    }
                  >
                    {submitState.type === "success"
                      ? d.submitSuccess
                      : submitState.serverMessage || d.errors.genericSubmit}
                  </div>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="mt-5 w-full"
              >
                {isSubmitting ? d.submitBusy : d.submitIdle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
