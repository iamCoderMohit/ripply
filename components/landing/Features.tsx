"use client";

const features = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>,
    color: "bg-brand-blue/10 text-brand-blue",
    title: "Auto-schedule & post",
    description: "Set your niche, posting frequency, and let Ripply handle the rest. Posts go live at peak engagement times.",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>,
    color: "bg-brand-green/10 text-brand-green",
    title: "AI post suggestions",
    description: "Every day, get fresh post ideas tailored to your niche — text, hooks, threads, and opinions that actually perform.",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    color: "bg-brand-yellow/20 text-yellow-600",
    title: "Reply assistant",
    description: "Browse X with our Chrome extension and get AI reply suggestions inline — never stare at a blank reply box again.",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    color: "bg-brand-coral/10 text-brand-coral",
    title: "AI-generated visuals",
    description: "Pro and Ultra plans include auto-generated images and videos matched to your post — no Canva needed.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-bold text-[clamp(2rem,5vw,3.5rem)] tracking-tight text-theme leading-[1]">
          Everything you need to<br />
          <span className="text-brand-blue">dominate your niche.</span>
        </h2>
        <p className="mt-4 text-theme-sec text-base max-w-md mx-auto">One tool. Your niche. Full autopilot.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="p-6 rounded-2xl border border-theme bg-theme hover:shadow-card-hover transition-all duration-200"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
              {f.icon}
            </div>
            <h3 className="font-semibold text-base text-theme mb-2">{f.title}</h3>
            <p className="text-sm text-theme-sec leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}