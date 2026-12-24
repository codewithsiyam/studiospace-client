"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Pencil, Share2, ShieldAlert, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BookingDialog } from "@/components/bookings/BookingDialog";
import { useAuth } from "@/hooks/use-session";
import { formatCurrency } from "@/lib/formatters";
import type { StudioDetail } from "@/types/studio";

export function StudioBookingSidebar({ studio }: { studio: StudioDetail }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { user } = useAuth();
  const isOwner = Boolean(user && user.id === studio.ownerId);
  const bookable = studio.status === "active" && !isOwner;

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Studio link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  }

  const action = isOwner ? (
    <Button asChild variant="outline" size="lg" className="w-full"><Link href={`/studios/edit/${studio.id}`}><Pencil aria-hidden />Edit your listing</Link></Button>
  ) : (
    <Button size="lg" className="w-full" onClick={() => setOpen(true)} disabled={!bookable}>Book Workspace Now</Button>
  );

  return (
    <>
      <aside className="hidden lg:block" aria-label="Booking">
        <div className="sticky top-24 rounded-2xl border bg-surface p-6 shadow-sm">
          <p><span className="font-display text-4xl">{formatCurrency(studio.hourlyRate)}</span><span className="text-muted-foreground"> / hour</span></p>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Security deposit</dt><dd className="font-medium">{formatCurrency(studio.securityDeposit)}</dd></div>
            <div className="flex justify-between"><dt className="flex items-center gap-1.5 text-muted-foreground"><Users className="size-4" aria-hidden />Capacity</dt><dd className="font-medium">Up to {studio.maxCapacity}</dd></div>
          </dl>
          <div className="mt-6 space-y-2.5">
            {action}
            <Button type="button" variant="outline" size="sm" className="w-full" onClick={handleShare}>
              {copied ? <Check className="size-4" aria-hidden /> : <Share2 className="size-4" aria-hidden />}
              {copied ? "Link copied" : "Share studio"}
            </Button>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">{isOwner ? "This is your studio." : "Free to request. No payment collected now. The host confirms before the slot is yours."}</p>
          {studio.status !== "active" && <p className="mt-3 flex items-center gap-2 text-sm text-warning"><ShieldAlert className="size-4" aria-hidden />This listing is not accepting new bookings.</p>}
        </div>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t bg-background/95 px-5 py-3 backdrop-blur lg:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <p><span className="text-xl font-semibold">{formatCurrency(studio.hourlyRate)}</span><span className="text-sm text-muted-foreground"> / hr</span></p>
        <div className="min-w-44">{action}</div>
      </div>

      {bookable && <BookingDialog studio={studio} open={open} onOpenChange={setOpen} />}
    </>
  );
}
