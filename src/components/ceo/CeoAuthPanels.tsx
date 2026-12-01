"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, KeyRound, Layers, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
  placeholder,
  required = true,
}: {
  id: string;
  value: string;
  onChange: (val: string) => void;
  autoComplete: string;
  placeholder?: string;
  required?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pr-11"
      />
      <button
        type="button"
        aria-pressed={visible}
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((prev) => !prev)}
        className="absolute inset-y-0 right-1 flex min-w-10 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900"
      >
        {visible ? (
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Eye className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

function CeoShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-indigo-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          InstituteOS
        </Link>
        <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-[11px] font-semibold text-slate-300">
          Private CEO Gate
        </span>
      </div>

      <Card className="w-full max-w-md border-slate-800 bg-white text-slate-950 shadow-2xl">
        <CardHeader>
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-indigo-400">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{subtitle}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}

export function CeoBootstrapPanel({
  bootstrapPasswordSet,
}: {
  bootstrapPasswordSet: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [bootstrapPassword, setBootstrapPassword] = useState("");
  const [permanentPassword, setPermanentPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (permanentPassword !== confirmPassword) {
      setError("Permanent password and confirmation do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/ceo/bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          fullName,
          bootstrapPassword,
          permanentPassword,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: { message?: string };
      } | null;

      if (!res.ok || !json?.success) {
        setError(json?.error?.message ?? "Bootstrap initialization failed.");
        return;
      }

      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CeoShell
      title="One-Time CEO Bootstrap"
      subtitle="Verify your server bootstrap password, create the permanent CEO account, and permanently lock bootstrap."
    >
      {!bootstrapPasswordSet ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <p className="font-semibold">CEO_BOOTSTRAP_PASSWORD is not set.</p>
          <p className="mt-1">
            Add <code>CEO_BOOTSTRAP_PASSWORD</code> to your server{" "}
            <code>.env.local</code> environment to initialize the first Platform CEO
            account, or insert your existing Supabase Auth user into{" "}
            <code>platform_admins</code>.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="ceo-boot-name"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              CEO full name
            </label>
            <Input
              id="ceo-boot-name"
              autoComplete="name"
              required
              placeholder="Rupesh Kumar"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="ceo-boot-email"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              Permanent CEO email
            </label>
            <Input
              id="ceo-boot-email"
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              placeholder="ceo@instituteos.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="ceo-boot-temp"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              Temporary bootstrap password
            </label>
            <PasswordInput
              id="ceo-boot-temp"
              autoComplete="off"
              placeholder="From server CEO_BOOTSTRAP_PASSWORD"
              value={bootstrapPassword}
              onChange={setBootstrapPassword}
            />
          </div>

          <div>
            <label
              htmlFor="ceo-boot-perm"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              New permanent password
            </label>
            <PasswordInput
              id="ceo-boot-perm"
              autoComplete="new-password"
              placeholder="12+ chars, upper/lower/number/symbol"
              value={permanentPassword}
              onChange={setPermanentPassword}
            />
          </div>

          <div>
            <label
              htmlFor="ceo-boot-confirm"
              className="mb-1.5 block text-sm font-medium text-slate-800"
            >
              Confirm permanent password
            </label>
            <PasswordInput
              id="ceo-boot-confirm"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={setConfirmPassword}
            />
          </div>

          {error ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
              {error}
            </div>
          ) : null}

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting
              ? "Initializing Permanent CEO Account..."
              : "Initialize CEO & Disable Bootstrap"}
          </Button>
        </form>
      )}
    </CeoShell>
  );
}

export function CeoLoginPanel() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/ceo/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: { message?: string };
      } | null;

      if (!res.ok || !json?.success) {
        setError(json?.error?.message ?? "Authentication failed.");
        return;
      }
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CeoShell
      title="CEO Control Center Sign In"
      subtitle="Sign in with your verified Platform Admin credentials."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="ceo-login-email"
            className="mb-1.5 block text-sm font-medium text-slate-800"
          >
            CEO email
          </label>
          <Input
            id="ceo-login-email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            placeholder="ceo@instituteos.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="ceo-login-password"
            className="mb-1.5 block text-sm font-medium text-slate-800"
          >
            Password
          </label>
          <PasswordInput
            id="ceo-login-password"
            autoComplete="current-password"
            value={password}
            onChange={setPassword}
          />
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
          >
            {error}
          </div>
        ) : null}

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Verifying session..." : "Sign In to CEO Dashboard"}
        </Button>
      </form>
    </CeoShell>
  );
}

export function CeoForcePasswordChangePanel({ email }: { email: string }) {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/ceo/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: { message?: string };
      } | null;

      if (!res.ok || !json?.success) {
        setError(json?.error?.message ?? "Failed to update password.");
        return;
      }

      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CeoShell
      title="Permanent Password Setup Required"
      subtitle={`Signed in as ${email}. Replace your temporary password before accessing CEO platform controls.`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <KeyRound className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Use at least 12 characters with uppercase, lowercase, number, and symbol.
          </span>
        </div>

        <div>
          <label
            htmlFor="ceo-force-pw"
            className="mb-1.5 block text-sm font-medium text-slate-800"
          >
            New permanent password
          </label>
          <PasswordInput
            id="ceo-force-pw"
            autoComplete="new-password"
            value={newPassword}
            onChange={setNewPassword}
          />
        </div>

        <div>
          <label
            htmlFor="ceo-force-confirm"
            className="mb-1.5 block text-sm font-medium text-slate-800"
          >
            Confirm permanent password
          </label>
          <PasswordInput
            id="ceo-force-confirm"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
          >
            {error}
          </div>
        ) : null}

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Updating..." : "Save Permanent Password & Continue"}
        </Button>
      </form>
    </CeoShell>
  );
}

export function CeoStatusMessagePanel({
  mode,
  missingKeys = [],
  detail,
}: {
  mode: "unconfigured" | "forbidden" | "database_error";
  missingKeys?: string[];
  detail?: string;
}) {
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/ceo/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <CeoShell
      title={
        mode === "unconfigured"
          ? "Supabase Configuration Required"
          : mode === "database_error"
            ? "Database Permission Error"
            : "Access Denied"
      }
      subtitle={
        mode === "unconfigured"
          ? "Connect this application to the shared InstituteOS Supabase project in .env.local."
          : mode === "database_error"
            ? "Could not verify CEO bootstrap state or Platform Admin privileges in Supabase."
            : "Only active Platform Admins in platform_admins may access /ceo."
      }
    >
      {mode === "unconfigured" ? (
        <div className="space-y-3 text-xs leading-relaxed text-slate-700">
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Missing environment variables: {missingKeys.join(", ")}</span>
          </div>
          <p>
            Configure <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code>, and{" "}
            <code>CEO_BOOTSTRAP_PASSWORD</code> in <code>.env.local</code>, then
            restart the server.
          </p>
        </div>
      ) : mode === "database_error" ? (
        <div className="space-y-4 text-xs leading-relaxed text-slate-700">
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-red-700"
          >
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {detail ??
                "Supabase rejected server queries on platform_admins / platform_settings. Review and execute supabase/FIX_SERVICE_ROLE_PRIVILEGES.sql in Supabase SQL Editor."}
            </span>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white"
          >
            Back to Marketing Home
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Institute owners, directors, teachers, and students are strictly
              isolated from platform-wide CEO controls.
            </span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSignOut} className="flex-1">
              Sign Out
            </Button>
            <Link
              href="/"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white"
            >
              Marketing Home
            </Link>
          </div>
        </div>
      )}
    </CeoShell>
  );
}
