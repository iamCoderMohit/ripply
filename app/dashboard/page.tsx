"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const niche = localStorage.getItem("ripply_niche");
    if (!niche) {
      router.replace("/dashboard/onboarding");
    } else {
      router.replace("/dashboard/feed");
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />
    </div>
  );
}