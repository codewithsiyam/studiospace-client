"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarCheck, CalendarClock, FileDown, Inbox, MapPin, Star, Users } from "lucide-react";
import { jsPDF } from "jspdf";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { ListSkeleton } from "@/components/common/LoadingSkeleton";
import { SmartImage } from "@/components/common/SmartImage";
import { StatusBadge } from "@/components/common/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate, formatDateTime, formatDuration, formatRange } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Booking, BookingStatus } from "@/types/booking";

type Mode = "guest" | "host";
type Action = "cancel" | "decline" | "hostCancel";
const FILTERS: ("All" | BookingStatus)[] = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

function downloadReceipt(b: Booking) {
  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("StudioSpace Booking Receipt", margin, margin);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text(`Booking ID: ${b.id}  •  Status: ${b.status}`, margin, margin + 10);

    let y = margin + 30;

    const rows = [
      ["Studio", b.studioTitle],
      ["Location", b.studioCity],
      ["When", formatRange(b.startAt, b.endAt)],
      ["Duration", formatDuration(b.durationHours)],
      ["Estimated Total", formatCurrency(b.estimatedTotal)],
    ];

    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 30, 30);
    rows.forEach(([label, value]) => {
      doc.setFontSize(12);
      doc.text(label, margin, y);
      doc.setFont("helvetica", "normal");
      const textWidth = doc.getTextWidth(value);
      doc.text(value, pageWidth - margin - textWidth, y);
      y += 12;
    });

    y += 10;

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Requested on ${formatDate(b.createdAt)}. No payment is collected on StudioSpace.`, margin, y);
    y += 8;
    doc.text(`Guest: ${b.guestName}`, margin, y);
    y += 8;
    doc.text(`Host: ${b.ownerName}`, margin, y);

    doc.save(`studiospace-receipt-${b.id}.pdf`);
    toast.success("Receipt downloaded");
  } catch {
    toast.error("Could not generate receipt. Please try again.");
  }
}

const COPY: Record<Action, { title: string; body: string; confirm: string }> = {
  cancel: { title: "Cancel this booking request?", body: "The host will no longer see it as a pending request. You can send a new request later.", confirm: "Cancel booking" },
  decline: { title: "Decline this request?", body: "The guest will see the booking as Cancelled by the host.", confirm: "Decline request" },
  hostCancel: { title: "Cancel this confirmed booking?", body: "The time slot becomes available again and the guest will see it as Cancelled by the host.", confirm: "Cancel booking" },
};

export function BookingsView({ mode }: { mode: Mode }) {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [pending, setPending] = useState<{ booking: Booking; action: Action } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(() => {
    apiFetch<Booking[]>(mode === "guest" ? "/bookings/my-bookings" : "/bookings/host-requests", { query: { limit: 50 } })
      .then(({ data }) => { setBookings(data); setError(null); })
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load bookings."));
  }, [mode]);
  useEffect(load, [load]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: bookings?.length ?? 0 };
    for (const b of bookings ?? []) c[b.status] = (c[b.status] ?? 0) + 1;
    return c;
  }, [bookings]);
  const visible = (bookings ?? []).filter((b) => filter === "All" || b.status === filter);

  async function run(b: Booking, kind: "cancel" | "Confirmed" | "Cancelled" | "Completed", success: string) {
    setBusyId(b.id);
    try {
      if (kind === "cancel") await apiFetch(`/bookings/${b.id}/cancel`, { method: "PATCH", body: {} });
      else await apiFetch(`/bookings/${b.id}/status`, { method: "PATCH", body: { status: kind } });
      toast.success(success);
      setPending(null);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "That did not work. Please try again.");
      load();
    } finally {
      setBusyId(null);
    }
  }

  function confirmPending() {
    if (!pending) return Promise.resolve();
    const { booking, action } = pending;
    if (action === "cancel") return run(booking, "cancel", "Booking cancelled");
    return run(booking, "Cancelled", action === "decline" ? "Request declined" : "Booking cancelled");
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={cn("rounded-full border px-4 py-2 text-sm font-medium transition-colors", filter === f ? "border-ink bg-ink text-ink-foreground" : "bg-surface hover:bg-muted")}>
            {f} <span className="opacity-70">{counts[f] ?? 0}</span>
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mb-6 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">{error} <button className="underline" onClick={load}>Try again</button></p>}
      {!bookings && !error && <ListSkeleton rows={3} />}

      {bookings && bookings.length === 0 && (
        mode === "guest" ? (
          <EmptyState icon={CalendarClock} title="No bookings yet" description="When you request a studio, it shows up here with its status." actions={<Link href="/studios" className={buttonVariants()}>Explore studios</Link>} />
        ) : (
          <EmptyState icon={Inbox} title="No booking requests yet" description="Requests for your studios will appear here. A complete listing with good photos gets more of them." actions={<Link href="/my-listings" className={buttonVariants()}>Manage my listings</Link>} />
        )
      )}
      {bookings && bookings.length > 0 && visible.length === 0 && <EmptyState icon={CalendarCheck} title={`No ${filter.toLowerCase()} bookings`} actions={<Button variant="outline" onClick={() => setFilter("All")}>Show all</Button>} />}

      <ul className="space-y-5">
        {visible.map((b) => (
          <li key={b.id} className="rounded-2xl border bg-surface p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href={`/studios/${b.studioId}`} className="block sm:w-52 sm:shrink-0" aria-label={`View ${b.studioTitle}`}>
                <SmartImage src={b.studioImage} alt="" wrapperClassName="aspect-[4/3] rounded-xl" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="!text-xl !font-semibold"><Link href={`/studios/${b.studioId}`} className="hover:underline">{b.studioTitle}</Link></h2>
                  <StatusBadge status={b.status} />
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" aria-hidden />{b.studioCity}</p>
                <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  <div><dt className="text-muted-foreground">When</dt><dd className="font-medium">{formatRange(b.startAt, b.endAt)}</dd></div>
                  <div><dt className="text-muted-foreground">Duration</dt><dd className="font-medium">{formatDuration(b.durationHours)}</dd></div>
                  <div><dt className="text-muted-foreground">{mode === "guest" ? "Host" : "Guest"}</dt><dd className="font-medium">{mode === "guest" ? b.ownerName : b.guestName}{mode === "host" && b.contactEmail ? ` (${b.contactEmail})` : ""}</dd></div>
                  <div><dt className="text-muted-foreground">Group</dt><dd className="flex items-center gap-1.5 font-medium"><Users className="size-4" aria-hidden />{b.attendees} {b.attendees === 1 ? "person" : "people"}</dd></div>
                  <div className="sm:col-span-2"><dt className="text-muted-foreground">Purpose</dt><dd className="font-medium">{b.purpose}</dd></div>
                </dl>
              </div>
              <div className="rounded-xl bg-muted/60 p-4 text-sm sm:w-56 sm:shrink-0">
                <div className="flex justify-between"><span className="text-muted-foreground">{formatCurrency(b.hourlyRate)} x {b.durationHours}h</span><span>{formatCurrency(b.rentalSubtotal)}</span></div>
                <div className="mt-1 flex justify-between"><span className="text-muted-foreground">Security deposit</span><span>{formatCurrency(b.securityDeposit)}</span></div>
                <div className="mt-2 flex justify-between border-t pt-2 font-semibold"><span>Estimated total</span><span>{formatCurrency(b.estimatedTotal)}</span></div>
                <p className="mt-2 text-xs text-muted-foreground">Requested {formatDate(b.createdAt)}. No payment is collected on StudioSpace.</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
              <details className="text-sm">
                <summary className="cursor-pointer font-medium">Status timeline</summary>
                <ol className="mt-2 space-y-1 text-muted-foreground">
                  {b.statusHistory.map((h, i) => (
                    <li key={i}>{h.status} on {formatDateTime(h.at)}{h.byRole !== "system" ? ` by ${h.byRole === mode ? "you" : h.byRole}` : ""}{h.note ? `: ${h.note}` : ""}</li>
                  ))}
                </ol>
              </details>
              <div className="flex flex-wrap gap-2">
                {(b.status === "Confirmed" || b.status === "Completed") && (
                  <Button variant="outline" size="sm" onClick={() => downloadReceipt(b)}>
                    <FileDown aria-hidden />Download Receipt
                  </Button>
                )}
                {b.permissions.canReview && <Link href={`/studios/${b.studioId}#reviews`} className={buttonVariants({ variant: "outline", size: "sm" })}><Star />Leave a review</Link>}
                {mode === "guest" && b.permissions.canCancel && <Button variant="outline" size="sm" className="text-danger" onClick={() => setPending({ booking: b, action: "cancel" })}>Cancel booking</Button>}
                {mode === "host" && b.permissions.canConfirm && <Button size="sm" loading={busyId === b.id} onClick={() => void run(b, "Confirmed", "Booking confirmed")}>Confirm</Button>}
                {mode === "host" && b.permissions.canDecline && <Button variant="outline" size="sm" onClick={() => setPending({ booking: b, action: "decline" })}>Decline</Button>}
                {mode === "host" && b.permissions.canComplete && <Button variant="ink" size="sm" loading={busyId === b.id} onClick={() => void run(b, "Completed", "Marked as completed")}>Mark completed</Button>}
                {mode === "host" && b.permissions.canHostCancel && <Button variant="outline" size="sm" className="text-danger" onClick={() => setPending({ booking: b, action: "hostCancel" })}>Cancel booking</Button>}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        open={!!pending}
        onOpenChange={(o) => !o && setPending(null)}
        title={pending ? COPY[pending.action].title : ""}
        description={<p>{pending ? COPY[pending.action].body : ""}</p>}
        confirmLabel={pending ? COPY[pending.action].confirm : ""}
        destructive
        loading={!!pending && busyId === pending.booking.id}
        onConfirm={confirmPending}
      />
    </>
  );
}
