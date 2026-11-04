import { format, formatDistanceToNowStrict } from "date-fns";

export const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);

export const formatRating = (n: number) => (n > 0 ? n.toFixed(1) : "New");

/** All dates arrive as UTC ISO strings and are shown in the viewer's local time zone. */
export const formatDate = (iso: string | Date) => format(new Date(iso), "EEE, d MMM yyyy");
export const formatTime = (iso: string | Date) => format(new Date(iso), "h:mm a");
export const formatDateTime = (iso: string | Date) => `${formatDate(iso)}, ${formatTime(iso)}`;
export const formatRange = (start: string, end: string) => {
  const s = new Date(start);
  const e = new Date(end);
  const sameDay = format(s, "yyyy-MM-dd") === format(e, "yyyy-MM-dd");
  return sameDay ? `${formatDate(s)}, ${formatTime(s)} to ${formatTime(e)}` : `${formatDateTime(s)} to ${formatDateTime(e)}`;
};
export const formatDuration = (hours: number) => `${hours} hour${hours === 1 ? "" : "s"}`;
export const timeAgo = (iso: string) => `${formatDistanceToNowStrict(new Date(iso))} ago`;
export const formatLocation = (l: { address: string; city: string }) => `${l.address}, ${l.city}`;
