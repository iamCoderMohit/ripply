"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8" />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-theme-subtle transition-colors text-theme-sec hover:text-theme"
      aria-label="Toggle dark mode"
    >
      {theme === "dark" ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5">
      <nav
        style={{
          background: scrolled ? "color-mix(in srgb, var(--bg) 90%, transparent)" : "color-mix(in srgb, var(--bg) 70%, transparent)",
          borderColor: "var(--bd)",
          backdropFilter: "blur(12px)",
        }}
        className={`flex items-center gap-6 px-5 py-2.5 rounded-full border transition-all duration-300 ${scrolled ? "shadow-card" : ""}`}
      >
        <Link href="/" className="flex items-center gap-2 mr-1">
          <div className="w-7 h-7 rounded-lg bg-brand-blue flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="4" cy="7" r="2.5" fill="white" />
              <circle cx="10" cy="4" r="1.8" fill="white" opacity="0.7" />
              <circle cx="10" cy="10" r="1.8" fill="white" opacity="0.5" />
            </svg>
          </div>
          <span className="font-semibold text-[15px] tracking-tight text-theme">Ripply</span>
        </Link>

        <Link href="#features" className="text-sm text-theme-sec hover:text-theme transition-colors">Features</Link>
        <Link href="#pricing" className="text-sm text-theme-sec hover:text-theme transition-colors">Pricing</Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="text-sm font-medium px-4 py-1.5 rounded-full hover:opacity-80 transition-opacity text-theme"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            Sign in
          </Link>
        </div>
      </nav>
    </header>
  );
}