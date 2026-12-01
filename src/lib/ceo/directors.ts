import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { validateEnvironment } from "@/lib/env";
import { recordAuditLog } from "@/lib/security/audit";

export interface InviteDirectorInput {
  organizationId: string;
  fullName: string;
  email: string;
  phone?: string;
  actorUserId: string;
  ipAddress?: string;
}

export interface InviteDirectorResult {
  userId: string;
  membershipId: string;
  email: string;
  status: "invited" | "active";
  deliveryMode: "email_sent" | "invite_link_generated" | "recovery_link_generated";
  oneTimeActionLink?: string;
}

async function findExistingAuthUserId(email: string): Promise<string | null> {
  const admin = createSupabaseAdminClient();
  const { data: profile } = await admin
    .from("profiles")
    .select("id")
    .ilike("email", email)
    .maybeSingle();
  if (profile?.id) return profile.id;

  const { data: listData } = await admin.auth.admin.listUsers({
    page: 1,
    perPage: 200,
  });
  const matched = listData?.users?.find(
    (u) => u.email?.toLowerCase() === email.toLowerCase(),
  );
  return matched?.id ?? null;
}

export async function inviteInstituteDirector(
  input: InviteDirectorInput,
): Promise<InviteDirectorResult> {
  const env = validateEnvironment();
  const admin = createSupabaseAdminClient();
  const normalizedEmail = input.email.trim().toLowerCase();
  const redirectTo = `${env.appUrl}/auth/callback?next=/auth/set-password`;

  const { data: branch } = await admin
    .from("branches")
    .select("id")
    .eq("organization_id", input.organizationId)
    .order("is_default", { ascending: false })
    .limit(1)
    .maybeSingle();

  let userId: string | null = null;
  let deliveryMode: InviteDirectorResult["deliveryMode"] = "email_sent";
  let oneTimeActionLink: string | undefined;

  const inviteRes = await admin.auth.admin.inviteUserByEmail(normalizedEmail, {
    redirectTo,
    data: {
      full_name: input.fullName,
      invited_role: "director",
      organization_id: input.organizationId,
    },
  });

  if (!inviteRes.error && inviteRes.data.user) {
    userId = inviteRes.data.user.id;
    deliveryMode = "email_sent";
  } else {
    const existingId = await findExistingAuthUserId(normalizedEmail);
    if (existingId) {
      userId = existingId;
      const recoveryRes = await admin.auth.admin.generateLink({
        type: "recovery",
        email: normalizedEmail,
        options: { redirectTo },
      });
      deliveryMode = "recovery_link_generated";
      oneTimeActionLink = recoveryRes.data?.properties?.action_link;
    } else {
      const linkRes = await admin.auth.admin.generateLink({
        type: "invite",
        email: normalizedEmail,
        options: {
          redirectTo,
          data: {
            full_name: input.fullName,
            invited_role: "director",
            organization_id: input.organizationId,
          },
        },
      });
      if (linkRes.error || !linkRes.data.user) {
        throw new Error(
          linkRes.error?.message ||
            inviteRes.error?.message ||
            "Could not invite director account.",
        );
      }
      userId = linkRes.data.user.id;
      deliveryMode = "invite_link_generated";
      oneTimeActionLink = linkRes.data.properties?.action_link;
    }
  }

  await admin.from("profiles").upsert({
    id: userId,
    full_name: input.fullName,
    email: normalizedEmail,
    ...(input.phone ? { phone: input.phone } : {}),
  });

  const { data: existingMembership } = await admin
    .from("organization_memberships")
    .select("id, status")
    .eq("organization_id", input.organizationId)
    .eq("user_id", userId)
    .eq("role", "director")
    .maybeSingle();

  let membershipId: string;
  let finalStatus: "invited" | "active" = "invited";

  if (existingMembership) {
    membershipId = existingMembership.id;
    finalStatus = existingMembership.status === "active" ? "active" : "invited";
    if (existingMembership.status === "suspended") {
      await admin
        .from("organization_memberships")
        .update({ status: "invited" })
        .eq("id", existingMembership.id);
    }
  } else {
    const { data: inserted, error: memErr } = await admin
      .from("organization_memberships")
      .insert({
        organization_id: input.organizationId,
        user_id: userId,
        branch_id: branch?.id ?? null,
        role: "director",
        status: "invited",
      })
      .select("id")
      .single();

    if (memErr || !inserted) {
      throw new Error("Could not create director organization membership.");
    }
    membershipId = inserted.id;
  }

  await recordAuditLog({
    organizationId: input.organizationId,
    actorUserId: input.actorUserId,
    actorRole: "super_admin",
    action: "ceo.director_invited",
    entityType: "organization_membership",
    entityId: membershipId,
    after: {
      email: normalizedEmail,
      role: "director",
      status: finalStatus,
      deliveryMode,
    },
    ipAddress: input.ipAddress,
  });

  return {
    userId,
    membershipId,
    email: normalizedEmail,
    status: finalStatus,
    deliveryMode,
    ...(oneTimeActionLink ? { oneTimeActionLink } : {}),
  };
}
