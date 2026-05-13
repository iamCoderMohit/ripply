"use client";

import { useEffect, useState } from "react";

type Provider =
  | "GROQ"
  | "OPENAI"
  | "RUNWAY"
  | "X_CONSUMER_KEY"
  | "X_CONSUMER_SECRET"
  | "X_ACCESS_TOKEN"
  | "X_ACCESS_SECRET";

type SavedKey = { provider: Provider; updatedAt: string };

// ── Key Input Row ──────────────────────────────────────────────
function KeyRow({
  label,
  provider,
  hint,
  saved,
  onSave,
  onDelete,
}: {
  label: string;
  provider: Provider;
  hint?: string;
  saved: boolean;
  onSave: (provider: Provider, value: string) => Promise<void>;
  onDelete: (provider: Provider) => Promise<void>;
}) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  async function handleSave() {
    if (!value.trim()) return;
    setLoading(true);
    await onSave(provider, value.trim());
    setLoading(false);
    setValue("");
    setEditing(false);
  }

  async function handleDelete() {
    setLoading(true);
    await onDelete(provider);
    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-2 py-4 border-b border-theme last:border-0">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-theme">{label}</p>
          {hint && <p className="text-xs text-theme-muted mt-0.5">{hint}</p>}
        </div>
        {saved && !editing ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-green flex items-center gap-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Saved
            </span>
            <button
              onClick={() => setEditing(true)}
              className="text-xs text-theme-sec hover:text-theme transition-colors px-2 py-1 rounded-lg hover:bg-theme-subtle"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="text-xs text-brand-coral hover:opacity-80 transition-opacity px-2 py-1 rounded-lg hover:bg-brand-coral/10 disabled:opacity-40"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <input
              type="password"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Paste key here"
              className="text-xs px-3 py-1.5 rounded-lg border border-theme bg-theme-subtle text-theme placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/30 w-48"
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
            />
            <button
              onClick={handleSave}
              disabled={loading || !value.trim()}
              className="text-xs font-medium px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity disabled:opacity-40"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              {loading ? "Saving…" : "Save"}
            </button>
            {editing && (
              <button
                onClick={() => { setEditing(false); setValue(""); }}
                className="text-xs text-theme-sec hover:text-theme transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Section Card ───────────────────────────────────────────────
function Section({
  title,
  desc,
  badge,
  children,
}: {
  title: string;
  desc: string;
  badge?: { label: string; color: string };
  children: React.ReactNode;
}) {
  return (
    <div className="card p-6 mb-4">
      <div className="flex items-start justify-between mb-1">
        <h2 className="font-bold text-base text-theme">{title}</h2>
        {badge && (
          <span
            className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
            style={{ background: badge.color + "18", color: badge.color }}
          >
            {badge.label}
          </span>
        )}
      </div>
      <p className="text-xs text-theme-muted mb-5">{desc}</p>
      {children}
    </div>
  );
}

// ── Settings Page ──────────────────────────────────────────────
export default function SettingsPage() {
  const [savedKeys, setSavedKeys] = useState<SavedKey[]>([]);
  const [loadingKeys, setLoadingKeys] = useState(true);

  // profile state
  const [niche, setNiche] = useState("");
  const [tone, setTone] = useState("educational");
  const [frequency, setFrequency] = useState("3");
  const [profileSaved, setProfileSaved] = useState(false);

  // tier — hardcoded for now, will come from DB later
  const tier = "FREE"; // FREE | PRO | ULTRA

  useEffect(() => {
    setNiche(localStorage.getItem("ripply_niche") ?? "");
    setTone(localStorage.getItem("ripply_tone") ?? "educational");
    setFrequency(localStorage.getItem("ripply_frequency") ?? "3");
    fetchKeys();
  }, []);

  async function fetchKeys() {
    setLoadingKeys(true);
    try {
      const res = await fetch("/api/keys");
      const data = await res.json();
      setSavedKeys(data.keys ?? []);
    } catch {
      // fail silently
    } finally {
      setLoadingKeys(false);
    }
  }

  function isSaved(provider: Provider) {
    return savedKeys.some((k) => k.provider === provider);
  }

  async function saveKey(provider: Provider, value: string) {
    await fetch("/api/keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, value }),
    });
    await fetchKeys();
  }

  async function deleteKey(provider: Provider) {
    await fetch("/api/keys", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider }),
    });
    await fetchKeys();
  }

  function saveProfile() {
    localStorage.setItem("ripply_niche", niche);
    localStorage.setItem("ripply_tone", tone);
    localStorage.setItem("ripply_frequency", frequency);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  }

  const TONES = ["educational", "witty", "hot takes", "storytelling", "motivational"];

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-bold text-2xl text-theme mb-8">Settings</h1>

      {/* Profile */}
      <Section title="Profile" desc="Your niche and posting preferences.">
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-medium text-theme-sec mb-1.5 block">Niche</label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. AI tools, fitness, crypto"
              className="w-full text-sm px-3 py-2 rounded-xl border border-theme bg-theme-subtle text-theme placeholder:text-theme-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-theme-sec mb-1.5 block">Tone</label>
            <div className="flex flex-wrap gap-2">
              {TONES.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all capitalize ${
                    tone === t
                      ? "border-brand-blue bg-brand-blue/10 text-brand-blue"
                      : "border-theme text-theme-sec hover:text-theme hover:bg-theme-subtle"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-theme-sec mb-1.5 block">
              Posts per week — <span className="text-theme">{frequency}</span>
            </label>
            <input
              type="range"
              min="1"
              max="21"
              step="1"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full accent-brand-blue"
            />
            <div className="flex justify-between text-2xs text-theme-muted mt-1">
              <span>1</span>
              <span>21</span>
            </div>
          </div>
          <button
            onClick={saveProfile}
            className="self-start text-sm font-medium px-5 py-2 rounded-full hover:opacity-80 transition-opacity"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            {profileSaved ? "✓ Saved" : "Save changes"}
          </button>
        </div>
      </Section>

      {/* Free AI — Groq */}
      <Section
        title="AI Model (Free)"
        desc="Groq's Llama 3 is used by default at no cost. Add your own key for higher rate limits."
        badge={{ label: "Free", color: "#00BA7C" }}
      >
        {loadingKeys ? (
          <div className="h-10 bg-theme-muted/20 rounded animate-pulse" />
        ) : (
          <KeyRow
            label="Groq API Key"
            provider="GROQ"
            hint="Get a free key at console.groq.com"
            saved={isSaved("GROQ")}
            onSave={saveKey}
            onDelete={deleteKey}
          />
        )}
      </Section>

      {/* Pro — X + OpenAI */}
      <Section
        title="Pro Features"
        desc="Connect your X Developer app to enable direct posting. Add OpenAI key for AI image generation."
        badge={{ label: "Pro", color: "#1D9BF0" }}
      >
        {tier === "FREE" ? (
          <div className="flex items-center justify-between py-3">
            <p className="text-sm text-theme-muted">Upgrade to Pro to unlock posting and images.</p>
            <button
              className="text-sm font-medium px-4 py-2 rounded-full hover:opacity-80 transition-opacity"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              Upgrade →
            </button>
          </div>
        ) : loadingKeys ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-10 bg-theme-muted/20 rounded animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            <p className="text-xs font-semibold text-theme-muted uppercase tracking-wider mb-3">X Developer Credentials</p>
            <KeyRow label="Consumer Key" provider="X_CONSUMER_KEY" hint="From your X Developer Portal app" saved={isSaved("X_CONSUMER_KEY")} onSave={saveKey} onDelete={deleteKey} />
            <KeyRow label="Consumer Secret" provider="X_CONSUMER_SECRET" saved={isSaved("X_CONSUMER_SECRET")} onSave={saveKey} onDelete={deleteKey} />
            <KeyRow label="Access Token" provider="X_ACCESS_TOKEN" saved={isSaved("X_ACCESS_TOKEN")} onSave={saveKey} onDelete={deleteKey} />
            <KeyRow label="Access Token Secret" provider="X_ACCESS_SECRET" saved={isSaved("X_ACCESS_SECRET")} onSave={saveKey} onDelete={deleteKey} />
            <p className="text-xs font-semibold text-theme-muted uppercase tracking-wider mt-5 mb-3">Image Generation</p>
            <KeyRow label="OpenAI API Key" provider="OPENAI" hint="Used for DALL-E 3 image generation" saved={isSaved("OPENAI")} onSave={saveKey} onDelete={deleteKey} />
          </>
        )}
      </Section>

      {/* Ultra — Runway */}
      <Section
        title="Ultra Features"
        desc="Add your Runway key to generate short video clips for your posts."
        badge={{ label: "Ultra", color: "#FF6B6B" }}
      >
        {tier !== "ULTRA" ? (
          <div className="flex items-center justify-between py-3">
            <p className="text-sm text-theme-muted">Upgrade to Ultra to unlock video generation.</p>
            <button
              className="text-sm font-medium px-4 py-2 rounded-full hover:opacity-80 transition-opacity"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              Upgrade →
            </button>
          </div>
        ) : loadingKeys ? (
          <div className="h-10 bg-theme-muted/20 rounded animate-pulse" />
        ) : (
          <KeyRow
            label="Runway API Key"
            provider="RUNWAY"
            hint="Get your key at runwayml.com"
            saved={isSaved("RUNWAY")}
            onSave={saveKey}
            onDelete={deleteKey}
          />
        )}
      </Section>
    </div>
  );
}