import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── Brand Colors ──────────────────────────────────────────
      colors: {
        brand: {
          blue:   "#1D9BF0", // X/Twitter blue
          green:  "#00BA7C", // engagement green
          yellow: "#FFD400", // highlight yellow
          coral:  "#FF6B6B", // warm accent
        },
        surface: {
          DEFAULT: "#FFFFFF",
          subtle:  "#F7F7F7",
          muted:   "#EFEFEF",
          dark:    "#0F0F0F",
          "dark-subtle": "#1A1A1A",
          "dark-muted":  "#252525",
        },
        text: {
          primary:   "#0F0F0F",
          secondary: "#536471",
          muted:     "#8B98A5",
          inverse:   "#FFFFFF",
          "dark-primary":   "#E7E9EA",
          "dark-secondary": "#71767B",
        },
        border: {
          DEFAULT: "#EFF3F4",
          dark:    "#2F3336",
        },
      },

      // ── Typography ────────────────────────────────────────────
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"], // Syne — bold headings
        body:    ["var(--font-body)", "sans-serif"],    // DM Sans — readable body
        mono:    ["var(--font-mono)", "monospace"],     // JetBrains Mono — code
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
      },

      // ── Spacing & Sizing ──────────────────────────────────────
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      // ── Shadows ───────────────────────────────────────────────
      boxShadow: {
        "card":       "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.10), 0 2px 4px rgba(0,0,0,0.06)",
        "glow-blue":  "0 0 20px rgba(29,155,240,0.25)",
        "glow-green": "0 0 20px rgba(0,186,124,0.25)",
      },

      // ── Animations ────────────────────────────────────────────
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-right": {
          "0%":   { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-4px)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.4" },
        },
      },
      animation: {
        "fade-up":          "fade-up 0.5s ease forwards",
        "fade-up-delay-1":  "fade-up 0.5s ease 0.1s forwards",
        "fade-up-delay-2":  "fade-up 0.5s ease 0.2s forwards",
        "fade-up-delay-3":  "fade-up 0.5s ease 0.3s forwards",
        "fade-in":          "fade-in 0.4s ease forwards",
        "slide-in-right":   "slide-in-right 0.4s ease forwards",
        "bounce-subtle":    "bounce-subtle 2s ease-in-out infinite",
        "pulse-dot":        "pulse-dot 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;