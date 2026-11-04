"use client";

import { useEffect, useState } from "react";
import { PrivatePage } from "@/components/common/PrivatePage";
import { PageHeader } from "@/components/common/SectionHeading";
import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/ui/avatar";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { apiFetch } from "@/lib/api";
import type { DashboardSummary } from "@/types/user";

function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    apiFetch<DashboardSummary>("/dashboard/summary").then((r) => setSummary(r.data)).catch((e) => setError(e instanceof Error ? e.message : "Could not load the dashboard."));
  }, []);

  return (
    <div className="container-page section-y">
      <PageHeader
        title={summary ? `Welcome back, ${summary.user.name.split(" ")[0]}` : "Dashboard"}
        description="Your hosting and booking activity in one place."
        action={summary && <div className="flex items-center gap-3 rounded-full border bg-surface py-1.5 pl-1.5 pr-4"><UserAvatar src={summary.user.image} name={summary.user.name} className="size-10" /><div className="text-sm"><p className="font-semibold leading-tight">{summary.user.name}</p><p className="text-muted-foreground">{summary.user.email}</p></div></div>}
      />
      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">{error}</p>}
      {!summary && !error && (
        <div className="space-y-4" role="status" aria-label="Loading dashboard"><div className="grid gap-4 sm:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div><Skeleton className="h-64 rounded-2xl" /></div>
      )}
      {summary && (
        <div className="space-y-10">
          <QuickActions />
          <DashboardStats summary={summary} />
          <section aria-labelledby="recent"><h2 id="recent" className="mb-4 !text-2xl">Recent activity</h2><RecentActivity items={summary.recentActivity} /></section>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return <PrivatePage>{() => <Dashboard />}</PrivatePage>;
}
