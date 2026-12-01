import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MarketingLocaleProvider } from "@/components/marketing/MarketingLocaleProvider";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { HeroSection } from "@/components/marketing/HeroSection";
import { PortalsShowcase } from "@/components/marketing/PortalsShowcase";
import { InstituteStoryTimeline } from "@/components/marketing/InstituteStoryTimeline";
import { PricingSection } from "@/components/marketing/PricingSection";
import { DemoInquirySection } from "@/components/marketing/DemoInquirySection";

describe("Marketing interactive & bilingual experience", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("switches across all four portals via click and arrow keys", () => {
    render(
      <MarketingLocaleProvider>
        <PortalsShowcase />
      </MarketingLocaleProvider>,
    );

    const parentTab = screen.getByRole("tab", { name: /Parent Portal/i });
    fireEvent.click(parentTab);
    expect(parentTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Know how your child is doing — even when you are not at the institute/i),
    ).toBeInTheDocument();

    const studentTab = screen.getByRole("tab", { name: /Student Portal/i });
    fireEvent.keyDown(parentTab, { key: "ArrowRight" });
    expect(studentTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Study\. Take Tests\. Track Your Progress\. Compete\. Improve\./i),
    ).toBeInTheDocument();

    const teacherTab = screen.getByRole("tab", { name: /Teacher Portal/i });
    fireEvent.keyDown(studentTab, { key: "ArrowRight" });
    expect(teacherTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Spend less time managing registers and more time helping students learn/i),
    ).toBeInTheDocument();
  });

  it("advances daily institute workflow timeline steps", () => {
    render(
      <MarketingLocaleProvider>
        <InstituteStoryTimeline />
      </MarketingLocaleProvider>,
    );

    expect(
      screen.getByRole("heading", { name: /A new student enquiry arrives/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByText("Director sees everything in one place"));
    expect(
      screen.getByRole("heading", {
        name: /Director sees everything in one place/i,
      }),
    ).toBeInTheDocument();
  });

  it("toggles pricing interval between monthly and yearly", () => {
    render(
      <MarketingLocaleProvider>
        <PricingSection
          plans={[
            {
              code: "starter",
              name: "Starter Academy",
              priceMonthlyInr: 1999,
              priceYearlyInr: 19990,
              maxStudents: 200,
              maxStorageGb: 10,
              features: { proctoring: false },
            },
          ]}
        />
      </MarketingLocaleProvider>,
    );

    expect(screen.getByText("₹1,999")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Yearly/i }));
    expect(screen.getByText("₹19,990")).toBeInTheDocument();
  });

  it("switches between English and Hindi while keeping demo form input intact", () => {
    render(
      <MarketingLocaleProvider>
        <SiteHeader instituteAppUrl="http://localhost:3001" />
        <HeroSection />
        <DemoInquirySection />
      </MarketingLocaleProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: /Your Entire Institute\. Every Person\. One Connected Platform\./i,
      }),
    ).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/Your Full Name/i);
    fireEvent.change(nameInput, { target: { value: "Rajesh Kulkarni" } });

    fireEvent.click(screen.getByRole("button", { name: "हिन्दी" }));

    expect(
      screen.getByRole("heading", {
        name: /आपका पूरा इंस्टीट्यूट। हर व्यक्ति। एक ही प्लेटफॉर्म।/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/आपका पूरा नाम/i)).toHaveValue(
      "Rajesh Kulkarni",
    );
  });
});
