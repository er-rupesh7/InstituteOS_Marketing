import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PortalsShowcase } from "@/components/marketing/PortalsShowcase";
import { PricingSection } from "@/components/marketing/PricingSection";

describe("Marketing interactive sections", () => {
  it("switches portal tabs via click and arrow keys", () => {
    render(<PortalsShowcase />);

    const teacherTab = screen.getByRole("tab", { name: /Teacher Portal/i });
    fireEvent.click(teacherTab);
    expect(teacherTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Focus faculty time on teaching/i),
    ).toBeInTheDocument();

    const studentTab = screen.getByRole("tab", { name: /Student Portal/i });
    fireEvent.keyDown(teacherTab, { key: "ArrowRight" });
    expect(studentTab).toHaveAttribute("aria-selected", "true");
  });

  it("toggles pricing interval between monthly and yearly", () => {
    render(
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
      />,
    );

    expect(screen.getByText("₹1,999")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Annual/i }));
    expect(screen.getByText("₹19,990")).toBeInTheDocument();
  });
});
