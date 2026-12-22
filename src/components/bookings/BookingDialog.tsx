"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addHours, format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { PriceBreakdown } from "./PriceBreakdown";
import { ApiError, apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-session";
import { MAX_BOOKING_HOURS } from "@/lib/constants";
import { formatRange } from "@/lib/formatters";
import type { AvailabilitySlot, Studio } from "@/types/studio";

export function BookingDialog({ studio, open, onOpenChange }: { studio: Pick<Studio, "id" | "title" | "hourlyRate" | "securityDeposit" | "maxCapacity">; open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter();
  const { user, isPending } = useAuth();
  const [date, setDate] = useState<Date | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const [duration, setDuration] = useState(2);
  const [attendees, setAttendees] = useState("1");
  const [purpose, setPurpose] = useState("");
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const start = useMemo(() => (date && hour !== null ? new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour) : null), [date, hour]);
  const end = start ? addHours(start, duration) : null;
  const conflict = start && end ? slots.some((s) => new Date(s.startAt) < end && new Date(s.endAt) > start) : false;
  const pastStart = start ? start.getTime() <= Date.now() : false;
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!start || !end) next.slot = "Choose a date and a start time.";
    const guests = Number(attendees);
    if (!Number.isInteger(guests) || guests < 1) next.attendees = "Enter at least 1 person.";
    else if (guests > studio.maxCapacity) next.attendees = `This studio fits up to ${studio.maxCapacity} people.`;
    if (purpose.trim().length < 3) next.purpose = "Tell the host briefly what you plan to do (at least 3 characters).";
    if (conflict) next.slot = "That time overlaps a confirmed booking. Choose another slot.";
    if (pastStart) next.slot = "That start time has already passed. Pick a later slot.";
    setErrors(next);
    if (Object.keys(next).length || !start || !end) return;

    setSubmitting(true);
    try {
      await apiFetch("/bookings", {
        method: "POST",
        body: { studioId: studio.id, startAt: start.toISOString(), endAt: end.toISOString(), timeZone, attendees: guests, purpose: purpose.trim() },
      });
      toast.success("Request sent. It stays Pending until the host confirms.");
      onOpenChange(false);
      router.push("/my-bookings");
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.error(err.message);
        setRefreshKey((k) => k + 1);
        setErrors({ slot: err.message });
      } else if (err instanceof ApiError && err.status === 401) {
        toast.error("Your session has expired. Please log in again.");
        router.push(`/login?next=/studios/${studio.id}`);
      } else {
        toast.error(err instanceof Error ? err.message : "Could not send the request");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogTitle>Book {studio.title}</DialogTitle>
        <DialogDescription>Pick a day and start time, then send a request. The host confirms or declines it.</DialogDescription>

        {!isPending && !user ? (
          <div className="mt-6 rounded-xl border bg-surface p-6 text-center">
            <p className="font-medium">Log in to request this studio</p>
            <p className="mt-1 text-sm text-muted-foreground">You can look at availability without an account, but requests are tied to your profile.</p>
            <Button asChild className="mt-5"><Link href={`/login?next=/studios/${studio.id}`}>Log in</Link></Button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-6" noValidate>
            <AvailabilityCalendar studioId={studio.id} selectedDate={date} onSelectDate={(d) => { setDate(d); setHour(null); }} selectedHour={hour} onSelectHour={setHour} refreshKey={refreshKey} onSlots={setSlots} />
            {errors.slot && <p className="text-sm text-danger" role="alert">{errors.slot}</p>}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="b-duration">Duration</Label>
                <Select id="b-duration" className="mt-2" value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
                  {Array.from({ length: MAX_BOOKING_HOURS }, (_, i) => i + 1).map((h) => <option key={h} value={h}>{h} hour{h > 1 ? "s" : ""}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="b-people">People (max {studio.maxCapacity})</Label>
                <Input id="b-people" type="number" min={1} max={studio.maxCapacity} inputMode="numeric" className="mt-2" value={attendees} onChange={(e) => setAttendees(e.target.value)} aria-invalid={Boolean(errors.attendees)} />
                {errors.attendees && <p className="mt-1.5 text-xs text-danger" role="alert">{errors.attendees}</p>}
              </div>
            </div>
            <div>
              <Label htmlFor="b-purpose">What will you be doing?</Label>
              <Textarea id="b-purpose" className="mt-2 min-h-24" maxLength={500} value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="For example: two-hour product shoot with a small crew" aria-invalid={Boolean(errors.purpose)} />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>{errors.purpose ? <span className="text-danger" role="alert">{errors.purpose}</span> : "A short note helps the host approve faster."}</span><span>{purpose.trim().length}/500</span></div>
            </div>

            {start && end && <p className="rounded-lg bg-muted px-4 py-3 text-sm"><strong>Your request:</strong> {formatRange(start.toISOString(), end.toISOString())} <span className="text-muted-foreground">({format(start, "zzz")}, {timeZone})</span></p>}
            <PriceBreakdown hourlyRate={studio.hourlyRate} hours={start ? duration : 0} securityDeposit={studio.securityDeposit} />

            <Button type="submit" size="lg" className="w-full" loading={submitting} disabled={conflict || pastStart}>Send booking request</Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
