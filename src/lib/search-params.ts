import { addHours, format } from "date-fns";

/** Turns date + start hour + duration (local time) into the ISO window the API expects. */
export function buildWindow(date: string, hour: string, duration: string) {
  if (!date || hour === "" || !duration) return null;
  const start = new Date(`${date}T${hour.padStart(2, "0")}:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  return { startAt: start.toISOString(), endAt: addHours(start, Number(duration)).toISOString() };
}

/** Reads startAt/endAt back into the form fields, so filters survive reloads and shared links. */
export function readWindow(startAt?: string, endAt?: string) {
  if (!startAt || !endAt) return { date: "", hour: "", duration: "2" };
  const s = new Date(startAt);
  const e = new Date(endAt);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return { date: "", hour: "", duration: "2" };
  return { date: format(s, "yyyy-MM-dd"), hour: String(s.getHours()), duration: String(Math.max(1, Math.round((e.getTime() - s.getTime()) / 3_600_000))) };
}

export const todayInput = () => format(new Date(), "yyyy-MM-dd");
export const hourLabel = (h: number) => format(new Date(2000, 0, 1, h), "h:mm a");
