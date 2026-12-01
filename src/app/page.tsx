import { validateEnvironment } from "@/lib/env";
import { getMarketingPlans } from "@/lib/marketing/plans";
import { MarketingLocaleProvider } from "@/components/marketing/MarketingLocaleProvider";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { SiteFooter } from "@/components/layouts/SiteFooter";
import { HeroSection } from "@/components/marketing/HeroSection";
import { PortalsShowcase } from "@/components/marketing/PortalsShowcase";
import { RoleSpotlights } from "@/components/marketing/RoleSpotlights";
import { InstituteStoryTimeline } from "@/components/marketing/InstituteStoryTimeline";
import { WebsiteAndMobileShowcase } from "@/components/marketing/WebsiteAndMobileShowcase";
import { CapabilitiesGrid } from "@/components/marketing/CapabilitiesGrid";
import { SecurityArchitectureSection } from "@/components/marketing/SecurityArchitectureSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FaqSection } from "@/components/marketing/FaqSection";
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
      "Coaching institute platform uniting Directors, staff, teachers, students, and parents with admissions, attendance, online tests, fees, and institute websites.",
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.priceMonthlyInr,
      priceCurrency: "INR",
    })),
  };

  return (
    <MarketingLocaleProvider>
      <div className="flex min-h-screen flex-col bg-slate-50">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <SiteHeader instituteAppUrl={env.instituteAppUrl} />

        <main className="flex-1">
          <HeroSection />
          <PortalsShowcase />
          <RoleSpotlights />
          <InstituteStoryTimeline />
          <WebsiteAndMobileShowcase />
          <CapabilitiesGrid />
          <SecurityArchitectureSection />
          <PricingSection plans={plans} />
          <FaqSection />
          <DemoInquirySection />
        </main>

        <SiteFooter instituteAppUrl={env.instituteAppUrl} />
      </div>
    </MarketingLocaleProvider>
  );
}
