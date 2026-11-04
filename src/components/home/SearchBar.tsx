"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { CATEGORIES, BOOKING_START_HOURS } from "@/lib/constants";
import { buildWindow, hourLabel, todayInput } from "@/lib/search-params";

function Field({ label, htmlFor, children, className }: { label: string; htmlFor: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

export function SearchBar() {
  const router = useRouter();
  const [v, setV] = useState({ location: "", category: "", date: "", hour: "10", duration: "2", guests: "" });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((p) => ({ ...p, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (v.location.trim()) params.set("location", v.location.trim());
    if (v.category) params.set("category", v.category);
    if (v.guests) params.set("minCapacity", v.guests);
    const w = buildWindow(v.date, v.hour, v.duration);
    if (w) { params.set("startAt", w.startAt); params.set("endAt", w.endAt); }
    router.push(`/studios${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <form onSubmit={submit} className="relative z-10 rounded-2xl border bg-surface p-4 shadow-xl sm:p-5 lg:-mt-14" aria-label="Search studios">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_1fr_0.9fr_0.9fr_0.7fr_auto] lg:items-end">
        <Field label="Location" htmlFor="s-location"><Input id="s-location" value={v.location} onChange={set("location")} placeholder="Area or city" autoComplete="off" /></Field>
        <Field label="Studio type" htmlFor="s-category">
          <Select id="s-category" value={v.category} onChange={set("category")}>
            <option value="">All types</option>
            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
          </Select>
        </Field>
        <Field label="Date" htmlFor="s-date"><Input id="s-date" type="date" min={todayInput()} value={v.date} onChange={set("date")} /></Field>
        <Field label="Start time" htmlFor="s-hour">
          <Select id="s-hour" value={v.hour} onChange={set("hour")}>{BOOKING_START_HOURS.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}</Select>
        </Field>
        <Field label="Duration" htmlFor="s-duration">
          <Select id="s-duration" value={v.duration} onChange={set("duration")}>{[1, 2, 3, 4, 6, 8, 10, 12].map((h) => <option key={h} value={h}>{h} hour{h > 1 ? "s" : ""}</option>)}</Select>
        </Field>
        <Field label="People" htmlFor="s-guests"><Input id="s-guests" type="number" min={1} max={500} inputMode="numeric" value={v.guests} onChange={set("guests")} placeholder="Any" /></Field>
        <Button type="submit" size="lg" className="sm:col-span-2 lg:col-span-1"><Search aria-hidden />Search</Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Choose a date to see only studios with no confirmed booking in that window.</p>
    </form>
  );
}
