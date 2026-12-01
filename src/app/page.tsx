import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { validateEnvironment } from "@/lib/env";
import { getMarketingPlans } from "@/lib/marketing/plans";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { SiteFooter } from "@/components/layouts/SiteFooter";
import { HeroWorkspacePreview } from "@/components/marketing/HeroWorkspacePreview";
import { PortalsShowcase } from "@/components/marketing/PortalsShowcase";
import { CapabilitiesGrid } from "@/components/marketing/CapabilitiesGrid";
import { WebsiteAndMobileShowcase } from "@/components/marketing/WebsiteAndMobileShowcase";
import { SecurityArchitectureSection } from "@/components/marketing/SecurityArchitectureSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { DemoInquirySection } from "@/components/marketing/DemoInquirySection";

export const dynamic = "force-dynamic";

export default async function MarketingHomePage() {
  const env = validateEnvironment();
  const { plans } = await getMarketingPlans();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "InstituteOS",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      "Multi-tenant coaching institute management platform unifying Director analytics, Teacher operations, Student exams, Parent portals, fee ledgers, and white-label websites.",
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.priceMonthlyInr,
      priceCurrency: "INR",
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader instituteAppUrl={env.instituteAppUrl} />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-grid-architectural relative overflow-hidden border-b border-slate-200 bg-white pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="animate-reveal-up lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Coaching Institute Operating System
                </div>

                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                  Run Your Entire Coaching Institute From One Intelligent Platform.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Unite admissions CRM, batch attendance, proctored online exams,
                  A+–D level placement, scholarship approvals, UPI fee ledgers,
                  and a white-label institute website inside one tenant-isolated
                  system.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#demo"
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Schedule Institute Onboarding
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#portals"
                    className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Explore Role Portals
                  </a>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-600 sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    4 Role-Isolated Portals
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-indigo-600"
                      aria-hidden="true"
                    />
                    PostgreSQL RLS Multi-Tenancy
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    Zero Fee Gateway Markup
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroWorkspacePreview />
              </div>
            </div>
          </div>
        </section>

        <CapabilitiesGrid />
        <PortalsShowcase />
        <WebsiteAndMobileShowcase />
        <SecurityArchitectureSection />
        <PricingSection plans={plans} />
        <DemoInquirySection />
      </main>

      <SiteFooter instituteAppUrl={env.instituteAppUrl} />
    </div>
  );
}
