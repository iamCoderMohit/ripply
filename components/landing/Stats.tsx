"use client";

export function Stats() {
  const stats = [
    { value: "2.4M+", label: "posts generated" },
    { value: "18K+",  label: "creators using Ripply" },
    { value: "3.1x",  label: "avg follower growth" },
    { value: "94%",   label: "post approval rate" },
  ];

  return (
    <section className="py-20 px-4 border-y border-theme bg-theme-subtle">
      <p className="text-center text-xs uppercase tracking-widest text-theme-muted mb-10">
        Trusted by creators across every niche
      </p>
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-bold text-[clamp(2rem,5vw,3.5rem)] leading-none tracking-tight text-theme">
              {s.value}
            </p>
            <p className="mt-2 text-sm text-theme-sec">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}