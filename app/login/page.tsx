"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-theme">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <circle cx="4" cy="7" r="2.5" fill="white" />
              <circle cx="10" cy="4" r="1.8" fill="white" opacity="0.7" />
              <circle cx="10" cy="10" r="1.8" fill="white" opacity="0.5" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-theme">Ripply</span>
        </div>

        {/* Card */}
        <div className="card p-8 text-center">
          <h1 className="font-bold text-2xl text-theme mb-2">Welcome back</h1>
          <p className="text-sm text-theme-sec mb-8">Sign in to grow your X account on autopilot.</p>

          {error && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-brand-coral/10 border border-brand-coral/20 text-brand-coral text-sm">
              {error === "OAuthCallback"
                ? "Something went wrong with X sign in. Try again."
                : "An error occurred. Please try again."}
            </div>
          )}

          <button
            onClick={() => signIn("twitter", { callbackUrl: "/dashboard" })}
            className="w-full flex items-center justify-center gap-3 py-3 px-6 rounded-full font-medium text-sm hover:opacity-80 transition-opacity"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            <svg width="16" height="16" viewBox="0 0 1200 1227" fill="currentColor">
              <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284zM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854z" />
            </svg>
            Continue with X
          </button>

          <p className="mt-6 text-xs text-theme-muted leading-relaxed">
            By continuing, you agree to Ripply's{" "}
            <a href="#" className="text-brand-blue hover:underline">Terms</a>{" "}
            and{" "}
            <a href="#" className="text-brand-blue hover:underline">Privacy Policy</a>.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-theme-muted">
          <a href="/" className="hover:text-theme transition-colors">← Back to home</a>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}