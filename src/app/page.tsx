import { validateEnvironment } from "@/lib/env";
import { getMarketingPlans } from "@/lib/marketing/plans";
import { MarketingLocaleProvider } from "@/components/marketing/MarketingLocaleProvider";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { SiteFooter } from "@/components/layouts/SiteFooter";
import { HeroSection } from "@/components/marketing/HeroSection";
import { DirectorCommandSection } from "@/components/marketing/DirectorCommandSection";
import { ConnectedRolesSection } from "@/components/marketing/ConnectedRolesSection";
import { FinancialVisibilitySection } from "@/components/marketing/FinancialVisibilitySection";
import { StaffManagementSection } from "@/components/marketing/StaffManagementSection";
import { ParentStudentSection } from "@/components/marketing/ParentStudentSection";
import { TeacherSection } from "@/components/marketing/TeacherSection";
import { InstituteStoryTimeline } from "@/components/marketing/InstituteStoryTimeline";
import { WebsiteAndMobileShowcase } from "@/components/marketing/WebsiteAndMobileShowcase";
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
      "Run your entire coaching institute from one place. Stay in control of admissions, fee collections, batches, attendance, online exams, parent updates, and your institute website.",
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.priceMonthlyInr,
      priceCurrency: "INR",
    })),
  };

  return (
    <MarketingLocaleProvider>
      <div className="flex min-h-screen flex-col bg-[#F4F5F7]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <SiteHeader instituteAppUrl={env.instituteAppUrl} />

        <main className="flex-1">
          <HeroSection />
          <DirectorCommandSection />
          <ConnectedRolesSection />
          <FinancialVisibilitySection />
          <StaffManagementSection />
          <ParentStudentSection />
          <TeacherSection />
          <InstituteStoryTimeline />
          <WebsiteAndMobileShowcase />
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
