"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, KeyRound, Layers } from "lucide-react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
    portalUrl?: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (password.length < 12) {
      setFeedback({
        type: "error",
        message: "Password must be at least 12 characters long.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setFeedback({
        type: "error",
        message: "Passwords do not match.",
      });
      return;
    }

    if (!isSupabaseConfigured()) {
      setFeedback({
        type: "error",
        message: "Supabase public configuration is missing.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setFeedback({ type: "error", message: error.message });
        return;
      }

      const res = await fetch("/api/auth/director-activate", {
        method: "POST",
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        data?: { instituteAppUrl?: string };
      } | null;

      setFeedback({
        type: "success",
        message:
          "Your permanent Director password has been saved and your institute access is active.",
        portalUrl: json?.data?.instituteAppUrl,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-950"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white">
          <Layers className="h-4 w-4 text-indigo-400" aria-hidden="true" />
        </span>
        InstituteOS
      </Link>

      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle>Set Your Director Password</CardTitle>
          <CardDescription>
            Create a strong permanent password (12+ characters) to activate your
            InstituteOS Director workspace.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="director-new-password"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                New password
              </label>
              <div className="relative">
                <Input
                  id="director-new-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={12}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-11"
                />
                <button
                  type="button"
                  aria-pressed={showPassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-1 flex min-w-10 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="director-confirm-password"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Confirm password
              </label>
              <Input
                id="director-confirm-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={12}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {feedback ? (
              <div
                role="status"
                aria-live="polite"
                className={
                  feedback.type === "success"
                    ? "rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800"
                    : "rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
                }
              >
                <div className="flex items-start gap-2">
                  {feedback.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div>
                    <p>{feedback.message}</p>
                    {feedback.portalUrl ? (
                      <a
                        href={feedback.portalUrl}
                        className="mt-2 inline-block font-semibold text-indigo-700 underline"
                      >
                        Open InstituteOS Portal →
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}

            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? "Saving password..." : "Activate Director Account"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
