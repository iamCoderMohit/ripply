import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Stats } from "@/components/landing/Stats";
import { Features } from "@/components/landing/Features";
import { Pricing } from "@/components/landing/Pricing";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Pricing />
      <footer className="py-8 text-center text-xs text-text-muted font-body border-t border-border">
        © {new Date().getFullYear()} Ripply. All rights reserved.
      </footer>
    </main>
  );
}