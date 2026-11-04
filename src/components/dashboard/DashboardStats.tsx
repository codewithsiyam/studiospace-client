import { CalendarCheck, CheckCircle2, Clock, Heart, Inbox, Store, type LucideIcon } from "lucide-react";
import type { DashboardSummary } from "@/types/user";

function Stat({ icon: Icon, label, value, hint }: { icon: LucideIcon; label: string; value: number | string; hint?: string }) {
  return (
    <div className="rounded-2xl border bg-surface p-5">
      <div className="flex items-center justify-between text-muted-foreground"><span className="text-sm">{label}</span><Icon className="size-5" aria-hidden /></div>
      <p className="mt-3 font-display text-4xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function DashboardStats({ summary }: { summary: DashboardSummary }) {
  const { host, guest } = summary;
  return (
    <div className="space-y-8">
      <section aria-labelledby="host-stats">
        <h2 id="host-stats" className="mb-4 !text-2xl">As a host</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={Store} label="My listings" value={host.totalListings} hint={`${host.activeListings} active, ${host.inactiveListings} inactive`} />
          <Stat icon={Inbox} label="Pending requests" value={host.pendingRequests} hint="Waiting for your answer" />
          <Stat icon={CalendarCheck} label="Upcoming confirmed" value={host.upcomingConfirmed} />
          <Stat icon={Clock} label="Booked hours, next 30 days" value={host.confirmedHoursNext30Days} hint="From confirmed bookings" />
        </div>
      </section>
      <section aria-labelledby="guest-stats">
        <h2 id="guest-stats" className="mb-4 !text-2xl">As a guest</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={CalendarCheck} label="Active bookings" value={guest.activeBookings} hint="Pending or confirmed" />
          <Stat icon={CheckCircle2} label="Completed" value={guest.completedBookings} />
          <Stat icon={Clock} label="All bookings" value={guest.totalBookings} />
          <Stat icon={Heart} label="Saved studios" value={guest.savedStudios} />
        </div>
      </section>
    </div>
  );
}
