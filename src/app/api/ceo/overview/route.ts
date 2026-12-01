import { apiError, apiSuccess } from "@/lib/utils/api";
import { CeoAuthError, resolveCeoContext } from "@/lib/auth/ceo";
import { loadCeoDashboardData } from "@/lib/ceo/dashboard";

export async function GET() {
  try {
    await resolveCeoContext();
    const data = await loadCeoDashboardData();
    return apiSuccess(data);
  } catch (err) {
    if (err instanceof CeoAuthError) {
      return apiError(err.code, err.message, err.status);
    }
    return apiError("INTERNAL_ERROR", "Failed to load CEO platform overview.", 500);
  }
}
