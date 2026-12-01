"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { marketingDemoInquirySchema } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type DemoFormInput = z.input<typeof marketingDemoInquirySchema>;

export function DemoInquirySection() {
  const [submitState, setSubmitState] = useState<{
    type: "success" | "error";
    message: string;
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
      data?: { message?: string };
      error?: { message?: string };
    } | null;

    if (!res.ok || !json?.success) {
      setSubmitState({
        type: "error",
        message:
          json?.error?.message ??
          "Could not submit your request. Please verify your details and try again.",
      });
      return;
    }

    setSubmitState({
      type: "success",
      message:
        json.data?.message ??
        "Request submitted. Our onboarding team will reach out to provision your institute workspace.",
    });
    reset({ studentBand: "200_1000" });
  }

  return (
    <section id="demo" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase">
              Institute Onboarding
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950">
              Launch your institute workspace with dedicated onboarding
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Tell us about your coaching institute, batches, and exam tracks. We
              provision your isolated tenant workspace, white-label microsite, and
              Director invitation link.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                Dedicated tenant slug or custom domain setup
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                Direct Director account invitation with secure password setup
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                Pre-configured level bands, scholarship slabs &amp; UPI fee ledger
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              aria-labelledby="demo-form-heading"
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <h3
                id="demo-form-heading"
                className="text-lg font-bold tracking-tight text-slate-950"
              >
                Request an InstituteOS Architecture Demo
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
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-full-name"
                    autoComplete="name"
                    placeholder="Dr. Rajesh Kulkarni"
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
                      {errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-institute-name"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Institute name <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-institute-name"
                    autoComplete="organization"
                    placeholder="Apex Science Academy"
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
                      {errors.instituteName.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Work email <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="director@institute.in"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "demo-email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p id="demo-email-error" className="mt-1 text-xs text-red-600">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-phone"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Mobile / WhatsApp number <span aria-hidden="true">*</span>
                  </label>
                  <Input
                    id="demo-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "demo-phone-error" : undefined}
                    {...register("phone")}
                  />
                  {errors.phone ? (
                    <p id="demo-phone-error" className="mt-1 text-xs text-red-600">
                      {errors.phone.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="demo-city"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    City
                  </label>
                  <Input
                    id="demo-city"
                    autoComplete="address-level2"
                    placeholder="Pune / Kota / Delhi"
                    {...register("city")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-student-band"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Active student strength
                  </label>
                  <select
                    id="demo-student-band"
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus-visible:border-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600/20 sm:text-sm"
                    {...register("studentBand")}
                  >
                    <option value="under_200">Up to 200 students</option>
                    <option value="200_1000">200 – 1,000 students</option>
                    <option value="1000_5000">1,000 – 5,000 students</option>
                    <option value="5000_plus">5,000+ multi-branch network</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="demo-notes"
                  className="mb-1.5 block text-sm font-medium text-slate-800"
                >
                  Exam tracks &amp; priorities
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  placeholder="JEE/NEET test series, manual UPI verification, parent portal, custom website..."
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
                    {submitState.message}
                  </div>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="mt-5 w-full"
              >
                {isSubmitting ? "Submitting request..." : "Schedule Demo & Onboarding"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
