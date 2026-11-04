import Link from "next/link";
import { Activity } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDateTime, timeAgo } from "@/lib/formatters";
import type { DashboardSummary } from "@/types/user";

export function RecentActivity({ items }: { items: DashboardSummary["recentActivity"] }) {
  if (items.length === 0) return <EmptyState icon={Activity} title="No activity yet" description="Requests you send or receive will be listed here." />;
  return (
    <ul className="divide-y rounded-2xl border bg-surface">
      {items.map((a) => (
        <li key={`${a.kind}-${a.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="font-medium">{a.kind === "host-request" ? `${a.otherParty} requested ${a.studioTitle}` : `You requested ${a.studioTitle}`}</p>
            <p className="text-sm text-muted-foreground">Session {formatDateTime(a.startAt)}. Updated {timeAgo(a.at)}.</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={a.status} />
            <Link href={a.kind === "host-request" ? "/host-requests" : "/my-bookings"} className="text-sm font-medium underline underline-offset-4">View</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
