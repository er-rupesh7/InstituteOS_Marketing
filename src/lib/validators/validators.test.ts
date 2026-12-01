import { describe, expect, it } from "vitest";
import {
  ceoBootstrapSchema,
  createInstituteSchema,
  inviteDirectorSchema,
  marketingDemoInquirySchema,
} from "@/lib/validators";

describe("validators", () => {
  it("validates marketing demo inquiry payload", () => {
    const ok = marketingDemoInquirySchema.safeParse({
      fullName: "Dr. Rajesh Kulkarni",
      instituteName: "Apex Science Academy",
      email: "director@apex.in",
      phone: "+919800000001",
      studentBand: "200_1000",
    });
    expect(ok.success).toBe(true);

    const bad = marketingDemoInquirySchema.safeParse({
      fullName: "A",
      instituteName: "",
      email: "invalid-email",
      phone: "12",
    });
    expect(bad.success).toBe(false);
  });

  it("enforces strong permanent password on CEO bootstrap", () => {
    const weak = ceoBootstrapSchema.safeParse({
      email: "ceo@instituteos.in",
      fullName: "Platform CEO",
      bootstrapPassword: "temp",
      permanentPassword: "weakpassword",
    });
    expect(weak.success).toBe(false);

    const strong = ceoBootstrapSchema.safeParse({
      email: "ceo@instituteos.in",
      fullName: "Platform CEO",
      bootstrapPassword: "temp",
      permanentPassword: "StrongCeoPassword#2026",
    });
    expect(strong.success).toBe(true);
  });

  it("validates institute onboarding and director invitation schemas", () => {
    const inst = createInstituteSchema.safeParse({
      name: "Apex Science Academy",
      slug: "apex-science",
      planCode: "growth",
      primaryColor: "#4338ca",
    });
    expect(inst.success).toBe(true);

    const invite = inviteDirectorSchema.safeParse({
      organizationId: "10000000-0000-4000-8000-000000000001",
      fullName: "Meera Deshmukh",
      email: "meera@apex.in",
    });
    expect(invite.success).toBe(true);
  });
});
