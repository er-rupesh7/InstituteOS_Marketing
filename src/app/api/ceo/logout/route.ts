import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { validateEnvironment } from "@/lib/env";
import { recordAuditLog } from "@/lib/security/audit";
import { getClientIp } from "@/lib/utils/api";

export async function POST(request: NextRequest) {
  const env = validateEnvironment();
  if (env.supabasePublicReady) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      await supabase.auth.signOut();
      if (user && env.supabaseServerReady) {
        await recordAuditLog({
          organizationId: null,
          actorUserId: user.id,
          actorRole: "super_admin",
          action: "ceo.logout",
          entityType: "platform_admin",
          entityId: user.id,
          ipAddress: getClientIp(request),
        });
      }
    } catch {
      // Ignore signOut errors on unconfigured sessions
    }
  }

  return NextResponse.json({ success: true });
}
