"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
      <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 border border-theme bg-theme-subtle animate-fade-in">
        <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse-dot" />
        <span className="text-xs font-medium text-theme-sec">AI-powered X growth — free to start</span>
      </div>

      <h1 className="font-bold text-[clamp(2.8rem,8vw,7rem)] leading-[0.95] tracking-tight text-theme max-w-4xl animate-fade-up">
        Grow on X,{" "}
        <span className="text-brand-blue">on autopilot.</span>
      </h1>

      <p className="mt-6 text-[clamp(1rem,2vw,1.2rem)] text-theme-sec max-w-xl leading-relaxed animate-fade-up-delay-1 opacity-0">
        Tell us your niche. We suggest what to post, generate images, and publish to X — automatically, every day.
      </p>

      <div className="mt-10 flex items-center gap-3 animate-fade-up-delay-2 opacity-0">
        <Link
          href="/login"
          className="flex items-center gap-2 font-medium text-sm px-6 py-3 rounded-full hover:opacity-80 transition-opacity"
          style={{ background: "var(--fg)", color: "var(--bg)" }}
        >
          <svg width="14" height="14" viewBox="0 0 1200 1227" fill="currentColor">
            <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284zM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854z" />
          </svg>
          Sign in with X
        </Link>
        <Link
          href="#pricing"
          className="flex items-center gap-1.5 text-sm font-medium border border-theme px-6 py-3 rounded-full hover:bg-theme-subtle transition-colors text-theme"
        >
          See plans
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Preview card */}
      <div className="mt-16 w-full max-w-sm animate-fade-up-delay-3 opacity-0">
        <div className="card p-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
              <span className="text-brand-blue text-xs font-bold">AI</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-xs font-semibold text-theme">Ripply AI</span>
                <span className="text-xs text-theme-muted">· just now</span>
                <span className="ml-auto text-[10px] bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full font-medium">suggested</span>
              </div>
              <p className="text-sm text-theme leading-snug">
                The fastest way to grow on X isn't posting more — it's posting{" "}
                <span className="font-semibold">smarter</span>. Here's what I learned after 90 days 🧵
              </p>
              <div className="mt-2 flex items-center gap-3 text-theme-muted">
                <span className="text-xs">♥ 248</span>
                <span className="text-xs">↻ 91</span>
                <button
                  className="ml-auto text-xs px-3 py-1 rounded-full font-medium hover:opacity-80 transition-opacity"
                  style={{ background: "var(--fg)", color: "var(--bg)" }}
                >
                  Post now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}