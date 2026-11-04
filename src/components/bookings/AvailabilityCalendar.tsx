"use client";
import { useEffect, useMemo, useState } from "react";
import { addDays, addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isBefore, isSameDay, isSameMonth, startOfDay, startOfMonth, startOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { BOOKING_START_HOURS, MAX_ADVANCE_DAYS } from "@/lib/constants";
import { hourLabel } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import type { AvailabilitySlot } from "@/types/studio";

interface Props {
  studioId: string;
  selectedDate: Date | null;
  onSelectDate?: (d: Date) => void;
  selectedHour?: number | null;
  onSelectHour?: (h: number) => void;
  /** Increment to force a refetch (e.g. after a 409 conflict). */
  refreshKey?: number;
  onSlots?: (slots: AvailabilitySlot[]) => void;
}

/** Shows real Confirmed bookings only. Pending requests do not block a slot until the host confirms them. */
export function AvailabilityCalendar({ studioId, selectedDate, onSelectDate, selectedHour, onSelectHour, refreshKey = 0, onSlots }: Props) {
  const [month, setMonth] = useState(() => startOfMonth(selectedDate ?? new Date()));
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const today = startOfDay(new Date());
  const interactive = Boolean(onSelectDate);

  useEffect(() => {
    let live = true;
    setLoading(true);
    setError(false);
    const from = isBefore(month, new Date()) ? new Date() : month;
    const to = addDays(endOfMonth(month), 2);
    apiFetch<{ slots: AvailabilitySlot[] }>(`/studios/${studioId}/availability`, { query: { from: from.toISOString(), to: to.toISOString() } })
      .then((r) => { if (live) { setSlots(r.data.slots); onSlots?.(r.data.slots); } })
      .catch(() => live && setError(true))
      .finally(() => live && setLoading(false));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studioId, month, refreshKey]);

  const days = useMemo(() => eachDayOfInterval({ start: startOfWeek(month), end: endOfWeek(endOfMonth(month)) }), [month]);
  const overlaps = (start: Date, end: Date) => slots.some((s) => new Date(s.startAt) < end && new Date(s.endAt) > start);
  const dayHasBooking = (d: Date) => overlaps(startOfDay(d), addDays(startOfDay(d), 1));
  const hourBooked = (d: Date, h: number) => { const s = new Date(d); s.setHours(h, 0, 0, 0); const e = new Date(s); e.setHours(h + 1); return overlaps(s, e); };
  const hourPast = (d: Date, h: number) => { const s = new Date(d); s.setHours(h, 0, 0, 0); return s.getTime() <= Date.now(); };
  const maxDate = addDays(today, MAX_ADVANCE_DAYS);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-sans text-base font-semibold">{format(month, "MMMM yyyy")}</h3>
        <div className="flex items-center gap-1">
          {loading && <Loader2 className="mr-1 size-4 animate-spin text-muted-foreground" aria-label="Loading availability" />}
          <button type="button" onClick={() => setMonth(addMonths(month, -1))} disabled={!isBefore(today, startOfMonth(month))} className="rounded-full p-2 hover:bg-muted disabled:opacity-30" aria-label="Previous month"><ChevronLeft className="size-4" /></button>
          <button type="button" onClick={() => setMonth(addMonths(month, 1))} disabled={startOfMonth(addMonths(month, 1)) > maxDate} className="rounded-full p-2 hover:bg-muted disabled:opacity-30" aria-label="Next month"><ChevronRight className="size-4" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground" aria-hidden>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d} className="py-1">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1" role="grid" aria-label={`Availability for ${format(month, "MMMM yyyy")}`}>
        {days.map((d) => {
          const past = isBefore(d, today) || d > maxDate;
          const inMonth = isSameMonth(d, month);
          const selected = selectedDate && isSameDay(d, selectedDate);
          const booked = !past && dayHasBooking(d);
          return (
            <button
              key={d.toISOString()}
              type="button"
              role="gridcell"
              disabled={!inMonth || (interactive && past)}
              onClick={() => onSelectDate?.(d)}
              aria-label={`${format(d, "EEEE d MMMM")}${booked ? ", has booked hours" : ""}`}
              aria-selected={selected || undefined}
              className={cn("relative flex aspect-square items-center justify-center rounded-lg text-sm transition-colors", !inMonth && "invisible", past && "text-muted-foreground/40", !past && inMonth && "hover:bg-muted", selected && "!bg-ink font-semibold !text-ink-foreground", !interactive && "cursor-default")}
            >
              {format(d, "d")}
              {booked && <span className={cn("absolute bottom-1 size-1 rounded-full", selected ? "bg-accent" : "bg-danger")} aria-hidden />}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-danger" aria-hidden />Has confirmed bookings</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-ink" aria-hidden />Selected</span>
      </div>
      {error && <p className="mt-3 text-sm text-danger" role="alert">Could not load availability. Try again shortly.</p>}

      {selectedDate && (
        <div className="mt-5">
          <p className="mb-2 text-sm font-semibold">{format(selectedDate, "EEEE, d MMMM")}</p>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-label="Hours">
            {BOOKING_START_HOURS.map((h) => {
              const booked = hourBooked(selectedDate, h);
              const past = hourPast(selectedDate, h);
              const chosen = selectedHour === h;
              const disabled = booked || past || !onSelectHour;
              return (
                <li key={h}>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => onSelectHour?.(h)}
                    aria-pressed={onSelectHour ? chosen : undefined}
                    className={cn("w-full rounded-lg border px-2 py-2 text-xs font-medium transition-colors", booked ? "border-danger/30 bg-danger/10 text-danger line-through" : past ? "text-muted-foreground/50" : "hover:bg-muted", chosen && "!border-ink !bg-ink !text-ink-foreground", !onSelectHour && !booked && !past && "text-foreground")}
                  >
                    {hourLabel(h)}
                    <span className="sr-only">{booked ? ", unavailable" : past ? ", passed" : ", available"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
