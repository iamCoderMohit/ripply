"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

const links = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  },
  {
    href: "/dashboard/schedule",
    label: "Schedule",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  },
  {
    href: "/dashboard/analytics",
    label: "Analytics",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 20h18M7 20V10m5 10V4m5 16v-6"/></svg>,
  },
  {
    href: "/dashboard/settings",
    label: "Settings",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 flex flex-col border-r border-theme py-5 px-3" style={{ background: "var(--bg)" }}>
      <Link href="/dashboard" className="flex items-center gap-2 px-3 mb-8">
        <div className="w-7 h-7 rounded-lg bg-brand-blue flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="4" cy="7" r="2.5" fill="white" />
            <circle cx="10" cy="4" r="1.8" fill="white" opacity="0.7" />
            <circle cx="10" cy="10" r="1.8" fill="white" opacity="0.5" />
          </svg>
        </div>
        <span className="font-bold text-[15px] tracking-tight text-theme">Ripply</span>
      </Link>

      <nav className="flex-1 flex flex-col gap-0.5">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active ? "bg-brand-blue/10 text-brand-blue" : "text-theme-sec hover:bg-theme-subtle hover:text-theme"
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-theme pt-4 px-3">
        <div className="flex items-center gap-2 mb-3">
          {session?.user?.image && (
            <img src={session.user.image} className="w-7 h-7 rounded-full" alt="avatar" />
          )}
          <p className="text-xs font-semibold text-theme truncate">{session?.user?.name}</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full text-xs text-theme-sec hover:text-theme transition-colors text-left"
        >
          Sign out →
        </button>
      </div>
    </aside>
  );
}