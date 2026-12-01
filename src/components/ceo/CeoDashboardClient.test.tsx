import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CeoDashboardClient } from "@/components/ceo/CeoDashboardClient";
import type { CeoDashboardData } from "@/lib/ceo/dashboard";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }),
}));

const MOCK_DATA: CeoDashboardData = {
  summary: {
    totalInstitutes: 2,
    activeInstitutes: 1,
    suspendedInstitutes: 1,
    totalStudents: 340,
    totalTeachers: 18,
    totalParents: 290,
    totalEmployees: 26,
    totalDirectors: 2,
    activeDirectors: 1,
    invitedDirectors: 1,
    monthlyRecurringRevenueInr: 4999,
    totalVerifiedFeeVolumeInr: 450000,
    pendingFeeVerifications: 3,
  },
  institutes: [
    {
      id: "10000000-0000-4000-8000-000000000001",
      name: "Apex Science Academy",
      slug: "apex-science",
      status: "active",
      defaultLocale: "en",
      primaryColor: "#4338ca",
      createdAt: "2026-11-15T10:00:00Z",
      planCode: "growth",
      planName: "Growth Institute",
      subscriptionStatus: "active",
      stats: {
        studentsCount: 240,
        teachersCount: 12,
        employeesCount: 18,
        parentsCount: 210,
        directorsCount: 1,
        verifiedRevenueInr: 350000,
        pendingVerificationCount: 2,
      },
    },
    {
      id: "10000000-0000-4000-8000-000000000002",
      name: "Sankalp NEET Academy",
      slug: "sankalp-neet",
      status: "suspended",
      defaultLocale: "hi",
      primaryColor: "#047857",
      createdAt: "2026-11-20T10:00:00Z",
      planCode: "starter",
      planName: "Starter Academy",
      subscriptionStatus: "past_due",
      stats: {
        studentsCount: 100,
        teachersCount: 6,
        employeesCount: 8,
        parentsCount: 80,
        directorsCount: 1,
        verifiedRevenueInr: 100000,
        pendingVerificationCount: 1,
      },
    },
  ],
  directors: [
    {
      membershipId: "20000000-0000-4000-8000-000000000001",
      userId: "30000000-0000-4000-8000-000000000001",
      organizationId: "10000000-0000-4000-8000-000000000001",
      organizationName: "Apex Science Academy",
      organizationSlug: "apex-science",
      fullName: "Dr. Rajesh Kulkarni",
      email: "director@apex.in",
      phone: "+919800000001",
      status: "active",
      createdAt: "2026-11-15T10:00:00Z",
    },
  ],
  plans: [
    {
      id: "40000000-0000-4000-8000-000000000001",
      code: "starter",
      name: "Starter Academy",
      priceMonthlyInr: 1999,
      priceYearlyInr: 19990,
      maxStudents: 200,
    },
    {
      id: "40000000-0000-4000-8000-000000000002",
      code: "growth",
      name: "Growth Institute",
      priceMonthlyInr: 4999,
      priceYearlyInr: 49990,
      maxStudents: 1000,
    },
  ],
  growthSeries: [
    { monthKey: "2026-11", label: "Nov 26", institutes: 2, students: 340 },
  ],
  planBreakdown: [
    { code: "starter", name: "Starter Academy", count: 1 },
    { code: "growth", name: "Growth Institute", count: 1 },
  ],
  auditLogs: [
    {
      id: "50000000-0000-4000-8000-000000000001",
      organizationId: null,
      actorRole: "super_admin",
      action: "ceo.institute_onboarded",
      entityType: "organization",
      entityId: "10000000-0000-4000-8000-000000000001",
      createdAt: "2026-11-20T10:00:00Z",
    },
  ],
};

describe("CeoDashboardClient", () => {
  it("renders database metrics, director directory, and filters institutes", () => {
    render(<CeoDashboardClient ceoEmail="ceo@instituteos.in" initialData={MOCK_DATA} />);

    expect(screen.getByText("340")).toBeInTheDocument();
    expect(screen.getByText("₹4,999")).toBeInTheDocument();
    expect(screen.getByText("Dr. Rajesh Kulkarni")).toBeInTheDocument();
    expect(screen.getByText("ceo.institute_onboarded")).toBeInTheDocument();

    const search = screen.getByLabelText("Search institutes");
    fireEvent.change(search, { target: { value: "Sankalp" } });

    expect(screen.getByText("/sankalp-neet")).toBeInTheDocument();
    expect(screen.queryByText("/apex-science")).not.toBeInTheDocument();
  });
});
