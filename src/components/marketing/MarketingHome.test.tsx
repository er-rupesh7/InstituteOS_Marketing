import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MarketingLocaleProvider } from "@/components/marketing/MarketingLocaleProvider";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { SiteFooter } from "@/components/layouts/SiteFooter";
import { HeroSection } from "@/components/marketing/HeroSection";
import { DirectorCommandSection } from "@/components/marketing/DirectorCommandSection";
import { ConnectedRolesSection } from "@/components/marketing/ConnectedRolesSection";
import { ParentStudentSection } from "@/components/marketing/ParentStudentSection";
import { InstituteStoryTimeline } from "@/components/marketing/InstituteStoryTimeline";
import { PricingSection } from "@/components/marketing/PricingSection";
import { DemoInquirySection } from "@/components/marketing/DemoInquirySection";

describe("Marketing interactive & bilingual experience", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("switches across Director Command Center tabs", () => {
    render(
      <MarketingLocaleProvider>
        <DirectorCommandSection />
      </MarketingLocaleProvider>,
    );

    const attendanceTab = screen.getByRole("tab", {
      name: /Batch Attendance/i,
    });
    fireEvent.click(attendanceTab);
    expect(attendanceTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Monitor daily batch attendance across branches/i),
    ).toBeInTheDocument();

    const scholarshipTab = screen.getByRole("tab", {
      name: /Scholarships & Leveling/i,
    });
    fireEvent.click(scholarshipTab);
    expect(scholarshipTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Approve merit fee waivers before invoices update/i),
    ).toBeInTheDocument();
  });

  it("switches across all five connected roles via click and arrow keys", () => {
    render(
      <MarketingLocaleProvider>
        <ConnectedRolesSection />
      </MarketingLocaleProvider>,
    );

    const directorTab = screen.getByRole("tab", { name: /Director/i });
    expect(directorTab).toHaveAttribute("aria-selected", "true");

    const managementTab = screen.getByRole("tab", {
      name: /Management Team/i,
    });
    fireEvent.keyDown(directorTab, { key: "ArrowRight" });
    expect(managementTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Management & Counsellor Desk/i),
    ).toBeInTheDocument();

    const parentTab = screen.getByRole("tab", { name: /Parents/i });
    fireEvent.click(parentTab);
    expect(parentTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Parent Portal")).toBeInTheDocument();
  });

  it("toggles between Parent Portal View and Student Portal View", () => {
    render(
      <MarketingLocaleProvider>
        <ParentStudentSection />
      </MarketingLocaleProvider>,
    );

    expect(screen.getByText(/This Week's Attendance/i)).toBeInTheDocument();

    const studentTab = screen.getByRole("tab", { name: /Student Portal View/i });
    fireEvent.click(studentTab);
    expect(studentTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Online Test Ready/i)).toBeInTheDocument();
  });

  it("advances the 9-step connected workflow timeline", () => {
    render(
      <MarketingLocaleProvider>
        <InstituteStoryTimeline />
      </MarketingLocaleProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Enquiry" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByText("Online Test"));
    expect(
      screen.getByRole("heading", { name: "Online Test" }),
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

  it("switches between English and Hindi while keeping demo form input intact and omits generic institute login links", () => {
    render(
      <MarketingLocaleProvider>
        <SiteHeader />
        <HeroSection />
        <DemoInquirySection />
        <SiteFooter />
      </MarketingLocaleProvider>,
    );

    expect(
      screen.queryByRole("link", { name: /Institute Login|Login to Institute/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /CEO Control Center/i })).toHaveAttribute(
      "href",
      "/ceo",
    );

    expect(
      screen.getByRole("heading", {
        name: /Your Entire Institute\. Under One Control\./i,
      }),
    ).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/Your Full Name/i);
    fireEvent.change(nameInput, { target: { value: "Rajesh Kulkarni" } });

    fireEvent.click(screen.getByRole("button", { name: "हिन्दी" }));

    expect(
      screen.getByRole("heading", {
        name: /आपका पूरा इंस्टीट्यूट। पूरी तरह आपके कंट्रोल में।/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/आपका पूरा नाम/i)).toHaveValue(
      "Rajesh Kulkarni",
    );
  });
});
