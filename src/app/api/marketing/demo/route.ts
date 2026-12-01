import type { NextRequest } from "next/server";
import { marketingDemoInquirySchema } from "@/lib/validators";
import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { validateEnvironment } from "@/lib/env";
import { recordAuditLog } from "@/lib/security/audit";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`marketing-demo:${ip}`, 6, 15 * 60_000);
  if (!rl.allowed) {
    return apiError(
      "RATE_LIMITED",
      "Too many demo requests from this connection. Please try again shortly.",
      429,
    );
  }

  const body = await request.json().catch(() => null);
  if (
    body &&
    typeof body === "object" &&
    "websiteUrl" in body &&
    typeof (body as { websiteUrl?: unknown }).websiteUrl === "string" &&
    (body as { websiteUrl: string }).websiteUrl.trim().length > 0
  ) {
    // Honeypot triggered — respond cleanly without storing spam
    return apiSuccess({ received: true, persisted: false }, 202);
  }

  const parsed = marketingDemoInquirySchema.safeParse(body);
  if (!parsed.success) {
    return apiError(
      "VALIDATION_ERROR",
      "Please check the highlighted form fields.",
      400,
      parsed.error.flatten(),
    );
  }

  const env = validateEnvironment();
  let persisted = false;

  if (env.supabaseServerReady) {
    await recordAuditLog({
      organizationId: null,
      actorUserId: null,
      actorRole: "marketing_visitor",
      action: "marketing.demo_requested",
      entityType: "demo_inquiry",
      entityId: parsed.data.email.toLowerCase(),
      after: {
        fullName: parsed.data.fullName,
        instituteName: parsed.data.instituteName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        city: parsed.data.city || null,
        studentBand: parsed.data.studentBand,
        notes: parsed.data.notes || null,
      },
      ipAddress: ip,
    });
    persisted = true;
  }

  return apiSuccess(
    {
      received: true,
      persisted,
      message:
        "Thank you. Your InstituteOS onboarding request has been logged for our team.",
    },
    201,
  );
}
