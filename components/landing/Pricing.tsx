"use client";

import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Try it out, no credit card needed.",
    cta: "Get started",
    highlight: false,
    features: ["5 posts/week", "Text only", "Groq AI", "Manual posting"],
  },
  {
    name: "Pro",
    price: "$12",
    period: "/mo",
    description: "For creators serious about growing.",
    cta: "Start Pro",
    highlight: true,
    features: ["Unlimited posts", "Text + AI images", "Auto-scheduling", "Reply assistant (Chrome ext)", "Analytics dashboard"],
  },
  {
    name: "Ultra",
    price: "$30",
    period: "/mo",
    description: "Full autopilot with video.",
    cta: "Start Ultra",
    highlight: false,
    features: ["Everything in Pro", "AI-generated videos", "Priority AI (BYOK support)", "Early access to new features"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 border-t border-theme bg-theme-subtle">
      <div className="text-center mb-14">
        <h2 className="font-bold text-[clamp(2rem,5vw,3.5rem)] tracking-tight text-theme leading-[1]">
          Simple pricing.
        </h2>
        <p className="mt-3 text-theme-sec text-base">Start free. Upgrade when you're ready.</p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-6 flex flex-col border ${
              plan.highlight ? "border-brand-blue shadow-glow-blue" : "border-theme"
            } bg-theme`}
            style={{ borderWidth: plan.highlight ? "2px" : "1px" }}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-semibold bg-brand-blue text-white px-3 py-1 rounded-full uppercase tracking-wider">
                Most popular
              </span>
            )}
            <div className="mb-4">
              <p className="font-semibold text-sm text-theme-sec">{plan.name}</p>
              <div className="flex items-end gap-1 mt-1">
                <span className="font-bold text-4xl text-theme">{plan.price}</span>
                <span className="text-theme-muted text-sm mb-1">{plan.period}</span>
              </div>
              <p className="text-xs text-theme-muted mt-1">{plan.description}</p>
            </div>

            <ul className="flex-1 space-y-2 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-theme-sec">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-green flex-shrink-0">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/login"
              className={`text-center text-sm font-medium py-2.5 rounded-full transition-all hover:opacity-80 ${
                plan.highlight ? "bg-brand-blue text-white" : ""
              }`}
              style={!plan.highlight ? { background: "var(--fg)", color: "var(--bg)" } : {}}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}