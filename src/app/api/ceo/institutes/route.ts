import type { NextRequest } from "next/server";
import { createInstituteSchema, patchInstituteSchema } from "@/lib/validators";
import { apiError, apiSuccess, getClientIp } from "@/lib/utils/api";
import { CeoAuthError, resolveCeoContext } from "@/lib/auth/ceo";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { recordAuditLog } from "@/lib/security/audit";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { inviteInstituteDirector } from "@/lib/ceo/directors";

const DEFAULT_LEVEL_BANDS = [
  { level: "A+", minPercent: 90 },
  { level: "A", minPercent: 75 },
  { level: "B", minPercent: 60 },
  { level: "C", minPercent: 40 },
  { level: "D", minPercent: 0 },
];

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  try {
    const ceo = await resolveCeoContext();
    const rl = checkRateLimit(`ceo-institutes:${ceo.userId}`, 30, 15 * 60_000);
    if (!rl.allowed) {
      return apiError("RATE_LIMITED", "Rate limit exceeded.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = createInstituteSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        "VALIDATION_ERROR",
        "Invalid institute onboarding payload.",
        400,
        parsed.error.flatten(),
      );
    }

    const payload = parsed.data;
    const admin = createSupabaseAdminClient();

    const { data: existingSlug } = await admin
      .from("organizations")
      .select("id")
      .eq("slug", payload.slug)
      .maybeSingle();

    if (existingSlug) {
      return apiError(
        "SLUG_TAKEN",
        "An institute with this URL slug already exists.",
        409,
      );
    }

    const { data: org, error: orgErr } = await admin
      .from("organizations")
      .insert({
        name: payload.name,
        slug: payload.slug,
        default_locale: payload.defaultLocale,
        primary_color: payload.primaryColor,
        status: "active",
      })
      .select("*")
      .single();

    if (orgErr || !org) {
      return apiError("ORG_CREATE_FAILED", "Could not create institute.", 500);
    }

    await Promise.all([
      admin.from("branches").insert({
        organization_id: org.id,
        name: "Main Campus",
        code: "MAIN",
        is_default: true,
      }),
      admin.from("organization_branding").insert({
        organization_id: org.id,
        institute_name: payload.name,
        short_name: payload.name.slice(0, 24),
        primary_color: payload.primaryColor,
        default_locale: payload.defaultLocale,
        ...(payload.contactEmail ? { contact_email: payload.contactEmail } : {}),
        ...(payload.contactPhone ? { contact_phone: payload.contactPhone } : {}),
        updated_by: ceo.userId,
      }),
      admin.from("institute_payment_settings").insert({
        organization_id: org.id,
        account_holder_name: payload.name,
        updated_by: ceo.userId,
      }),
      admin.from("level_policies").insert({
        organization_id: org.id,
        name: "Standard 5-Tier Placement",
        version_number: 1,
        bands_json: DEFAULT_LEVEL_BANDS,
        is_active: true,
      }),
      admin.from("scholarship_policies").insert({
        organization_id: org.id,
        name: "Admission Merit Scholarship v1",
        version_number: 1,
        slabs_json: [
          { minPercent: 95, discountPercent: 75, label: "Merit Platinum" },
          { minPercent: 85, discountPercent: 50, label: "Merit Gold" },
          { minPercent: 75, discountPercent: 25, label: "Merit Silver" },
        ],
        is_active: true,
      }),
    ]);

    const { data: plan } = await admin
      .from("saas_plans")
      .select("id")
      .eq("code", payload.planCode)
      .maybeSingle();

    if (plan) {
      await admin.from("saas_subscriptions").insert({
        organization_id: org.id,
        plan_id: plan.id,
        status: "trialing",
      });
    }

    await recordAuditLog({
      organizationId: org.id,
      actorUserId: ceo.userId,
      actorRole: "super_admin",
      action: "ceo.institute_onboarded",
      entityType: "organization",
      entityId: org.id,
      after: { name: org.name, slug: org.slug, planCode: payload.planCode },
      ipAddress: ip,
    });

    let directorInvite = null;
    if (payload.directorEmail && payload.directorFullName) {
      directorInvite = await inviteInstituteDirector({
        organizationId: org.id,
        fullName: payload.directorFullName,
        email: payload.directorEmail,
        phone: payload.directorPhone || undefined,
        actorUserId: ceo.userId,
        ipAddress: ip,
      });
    }

    return apiSuccess({ institute: org, directorInvite }, 201);
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError(
      "INTERNAL_ERROR",
      err instanceof Error ? err.message : "Failed to onboard institute.",
      500,
    );
  }
}

export async function PATCH(request: NextRequest) {
  const ip = getClientIp(request);
  try {
    const ceo = await resolveCeoContext();
    const body = await request.json().catch(() => null);
    const parsed = patchInstituteSchema.safeParse(body);
    if (!parsed.success) {
      return apiError("VALIDATION_ERROR", "Invalid institute update payload.", 400);
    }

    const payload = parsed.data;
    const admin = createSupabaseAdminClient();

    const { data: existing } = await admin
      .from("organizations")
      .select("id, name, status")
      .eq("id", payload.organizationId)
      .maybeSingle();

    if (!existing) {
      return apiError("ORG_NOT_FOUND", "Institute not found.", 404);
    }

    if (payload.name || payload.status) {
      await admin
        .from("organizations")
        .update({
          ...(payload.name ? { name: payload.name } : {}),
          ...(payload.status ? { status: payload.status } : {}),
        })
        .eq("id", payload.organizationId);
    }

    if (payload.planCode || payload.subscriptionStatus) {
      let planId: string | undefined;
      if (payload.planCode) {
        const { data: plan } = await admin
          .from("saas_plans")
          .select("id")
          .eq("code", payload.planCode)
          .maybeSingle();
        if (!plan) {
          return apiError("PLAN_NOT_FOUND", "SaaS plan not found.", 404);
        }
        planId = plan.id;
      }

      const { data: existingSub } = await admin
        .from("saas_subscriptions")
        .select("id")
        .eq("organization_id", payload.organizationId)
        .maybeSingle();

      if (existingSub) {
        await admin
          .from("saas_subscriptions")
          .update({
            ...(planId ? { plan_id: planId } : {}),
            ...(payload.subscriptionStatus
              ? { status: payload.subscriptionStatus }
              : {}),
          })
          .eq("organization_id", payload.organizationId);
      } else if (planId) {
        await admin.from("saas_subscriptions").insert({
          organization_id: payload.organizationId,
          plan_id: planId,
          status: payload.subscriptionStatus ?? "active",
        });
      }
    }

    await recordAuditLog({
      organizationId: payload.organizationId,
      actorUserId: ceo.userId,
      actorRole: "super_admin",
      action: "ceo.institute_updated",
      entityType: "organization",
      entityId: payload.organizationId,
      before: existing,
      after: payload,
      ipAddress: ip,
    });

    return apiSuccess({ updated: true, organizationId: payload.organizationId });
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError("INTERNAL_ERROR", "Failed to update institute.", 500);
  }
}
