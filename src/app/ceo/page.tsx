import type { Metadata } from "next";
import { validateEnvironment } from "@/lib/env";
import {
  CeoAuthError,
  getCeoBootstrapStatus,
  resolveCeoContext,
} from "@/lib/auth/ceo";
import { loadCeoDashboardData, type CeoDashboardData } from "@/lib/ceo/dashboard";
import {
  CeoBootstrapPanel,
  CeoForcePasswordChangePanel,
  CeoLoginPanel,
  CeoStatusMessagePanel,
} from "@/components/ceo/CeoAuthPanels";
import { CeoDashboardClient } from "@/components/ceo/CeoDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CEO Control Center",
  robots: { index: false, follow: false },
};

type CeoPageState =
  | { mode: "unconfigured"; missingKeys: string[] }
  | { mode: "database_error"; detail: string }
  | { mode: "bootstrap"; bootstrapPasswordSet: boolean }
  | { mode: "login" }
  | { mode: "forbidden" }
  | { mode: "force_password_change"; email: string }
  | { mode: "ready"; email: string; data: CeoDashboardData };

async function loadCeoPageState(): Promise<CeoPageState> {
  const env = validateEnvironment();
  if (!env.supabaseServerReady) {
    return { mode: "unconfigured", missingKeys: env.missingKeys };
  }

  let bootstrap;
  try {
    bootstrap = await getCeoBootstrapStatus();
  } catch (err) {
    return {
      mode: "database_error",
      detail:
        err instanceof Error
          ? err.message
          : "Unable to verify CEO bootstrap state in Supabase.",
    };
  }

  try {
    const ceo = await resolveCeoContext({ allowPendingPasswordChange: true });

    if (ceo.mustChangePassword) {
      return { mode: "force_password_change", email: ceo.email };
    }

    const data = await loadCeoDashboardData();
    return { mode: "ready", email: ceo.email, data };
  } catch (err) {
    if (err instanceof CeoAuthError) {
      if (err.status === 503) {
        return { mode: "database_error", detail: err.message };
      }
      if (err.status === 401) {
        if (bootstrap.bootstrapAllowed || !bootstrap.initialized) {
          return {
            mode: "bootstrap",
            bootstrapPasswordSet: bootstrap.bootstrapPasswordSet,
          };
        }
        return { mode: "login" };
      }
      if (err.code === "PASSWORD_CHANGE_REQUIRED") {
        return { mode: "login" };
      }
    }
    return { mode: "forbidden" };
  }
}

export default async function CeoPage() {
  const state = await loadCeoPageState();

  if (state.mode === "unconfigured") {
    return (
      <CeoStatusMessagePanel
        mode="unconfigured"
        missingKeys={state.missingKeys}
      />
    );
  }

  if (state.mode === "database_error") {
    return (
      <CeoStatusMessagePanel mode="database_error" detail={state.detail} />
    );
  }

  if (state.mode === "bootstrap") {
    return (
      <CeoBootstrapPanel bootstrapPasswordSet={state.bootstrapPasswordSet} />
    );
  }

  if (state.mode === "login") {
    return <CeoLoginPanel />;
  }

  if (state.mode === "force_password_change") {
    return <CeoForcePasswordChangePanel email={state.email} />;
  }

  if (state.mode === "forbidden") {
    return <CeoStatusMessagePanel mode="forbidden" />;
  }

  return (
    <CeoDashboardClient ceoEmail={state.email} initialData={state.data} />
  );
}
