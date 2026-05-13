"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const NICHES = [
  "Tech & AI", "Startup & Business", "Marketing", "Personal Finance",
  "Fitness & Health", "Creator Economy", "Design & UX", "Coding & Dev",
  "Mindset & Productivity", "Crypto & Web3", "Politics & News", "Sports",
];

const FREQUENCIES = [
  { value: 1, label: "1×/day", desc: "Consistent, low effort" },
  { value: 2, label: "2×/day", desc: "Steady growth mode" },
  { value: 3, label: "3×/day", desc: "Aggressive growth" },
];

export default function OnboardingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [niche, setNiche] = useState("");
  const [customNiche, setCustomNiche] = useState("");
  const [frequency, setFrequency] = useState(1);

  function handleFinish() {
    const finalNiche = niche === "custom" ? customNiche : niche;
    if (!finalNiche) return;
    localStorage.setItem("ripply_niche", finalNiche);
    localStorage.setItem("ripply_frequency", String(frequency));
    router.push("/dashboard/feed");
  }

  return (
    <div className="max-w-xl mx-auto pt-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-theme-muted mb-1">Step {step} of 2</p>
        <div className="w-full h-1 rounded-full bg-theme-subtle">
          <div
            className="h-1 rounded-full bg-brand-blue transition-all duration-300"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>
      </div>

      {step === 1 && (
        <div className="animate-fade-in">
          <h1 className="font-bold text-2xl text-theme mb-1">
            Hey {session?.user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-theme-sec text-sm mb-6">What's your niche? We'll tailor post suggestions just for you.</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {NICHES.map((n) => (
              <button
                key={n}
                onClick={() => setNiche(n)}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-all text-left ${
                  niche === n
                    ? "border-brand-blue bg-brand-blue/10 text-brand-blue"
                    : "border-theme text-theme-sec hover:border-brand-blue/50 hover:text-theme bg-theme"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              onClick={() => setNiche("custom")}
              className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-all text-left ${
                niche === "custom"
                  ? "border-brand-blue bg-brand-blue/10 text-brand-blue"
                  : "border-theme text-theme-sec hover:border-brand-blue/50 hover:text-theme bg-theme"
              }`}
            >
              Other…
            </button>
          </div>

          {niche === "custom" && (
            <input
              autoFocus
              value={customNiche}
              onChange={(e) => setCustomNiche(e.target.value)}
              placeholder="e.g. Sustainable Fashion"
              className="w-full px-4 py-2.5 rounded-xl border border-theme bg-theme text-theme text-sm outline-none focus:border-brand-blue transition-colors mb-4"
            />
          )}

          <button
            disabled={!niche || (niche === "custom" && !customNiche)}
            onClick={() => setStep(2)}
            className="w-full py-3 rounded-full font-medium text-sm transition-opacity disabled:opacity-40 hover:opacity-80"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            Continue →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <h1 className="font-bold text-2xl text-theme mb-1">How often should we post?</h1>
          <p className="text-theme-sec text-sm mb-6">You can change this anytime in settings.</p>

          <div className="flex flex-col gap-3 mb-8">
            {FREQUENCIES.map((f) => (
              <button
                key={f.value}
                onClick={() => setFrequency(f.value)}
                className={`flex items-center justify-between px-5 py-4 rounded-xl border transition-all ${
                  frequency === f.value
                    ? "border-brand-blue bg-brand-blue/10"
                    : "border-theme bg-theme hover:border-brand-blue/50"
                }`}
              >
                <div className="text-left">
                  <p className={`font-semibold text-sm ${frequency === f.value ? "text-brand-blue" : "text-theme"}`}>
                    {f.label}
                  </p>
                  <p className="text-xs text-theme-muted">{f.desc}</p>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                  frequency === f.value ? "border-brand-blue bg-brand-blue" : "border-theme-muted"
                }`} />
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 rounded-full text-sm font-medium border border-theme text-theme-sec hover:text-theme transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={handleFinish}
              className="flex-1 py-3 rounded-full font-medium text-sm hover:opacity-80 transition-opacity"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              Let's go 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}