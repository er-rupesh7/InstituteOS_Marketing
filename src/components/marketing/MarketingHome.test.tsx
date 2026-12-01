import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MarketingLocaleProvider } from "@/components/marketing/MarketingLocaleProvider";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { HeroSection } from "@/components/marketing/HeroSection";
import { PortalsShowcase } from "@/components/marketing/PortalsShowcase";
import { PricingSection } from "@/components/marketing/PricingSection";
import { DemoInquirySection } from "@/components/marketing/DemoInquirySection";

describe("Marketing interactive & bilingual experience", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("switches portal tabs via click and arrow keys", () => {
    render(
      <MarketingLocaleProvider>
        <PortalsShowcase />
      </MarketingLocaleProvider>,
    );

    const teacherTab = screen.getByRole("tab", { name: /Teacher Portal/i });
    fireEvent.click(teacherTab);
    expect(teacherTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Spend less time on paperwork/i),
    ).toBeInTheDocument();

    const studentTab = screen.getByRole("tab", { name: /Student Portal/i });
    fireEvent.keyDown(teacherTab, { key: "ArrowRight" });
    expect(studentTab).toHaveAttribute("aria-selected", "true");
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
        name: /Run Your Entire Coaching Institute From One Place/i,
      }),
    ).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/Your Full Name/i);
    fireEvent.change(nameInput, { target: { value: "Rajesh Kulkarni" } });

    fireEvent.click(screen.getByRole("button", { name: "हिन्दी" }));

    expect(
      screen.getByRole("heading", {
        name: /अपने पूरे कोचिंग इंस्टीट्यूट को एक ही जगह से चलाएं/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/आपका पूरा नाम/i)).toHaveValue(
      "Rajesh Kulkarni",
    );
  });
});
