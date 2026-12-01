import { apiSuccess } from "@/lib/utils/api";
import { validateEnvironment } from "@/lib/env";

export async function GET() {
  const env = validateEnvironment();
  return apiSuccess({
    status: "ok",
    service: "instituteos-marketing",
    supabasePublicReady: env.supabasePublicReady,
    supabaseServerReady: env.supabaseServerReady,
    timestamp: new Date().toISOString(),
  });
}
