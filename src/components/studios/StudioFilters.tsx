"use client";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input, Select } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { AMENITIES, BOOKING_START_HOURS, CATEGORIES } from "@/lib/constants";
import { buildWindow, hourLabel, readWindow, todayInput } from "@/lib/search-params";

const FILTER_KEYS = ["category", "location", "startAt", "endAt", "minCapacity", "minPrice", "maxPrice", "minRating", "amenities"];

function FilterForm({ onApplied, formId }: { onApplied?: () => void; formId: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const win = readWindow(sp.get("startAt") ?? undefined, sp.get("endAt") ?? undefined);
  const [state, setState] = useState({
    category: sp.get("category") ?? "",
    location: sp.get("location") ?? "",
    date: win.date,
    hour: win.hour || "10",
    duration: win.duration,
    minCapacity: sp.get("minCapacity") ?? "",
    minPrice: sp.get("minPrice") ?? "",
    maxPrice: sp.get("maxPrice") ?? "",
    minRating: sp.get("minRating") ?? "",
    amenities: (sp.get("amenities") ?? "").split(",").filter(Boolean),
  });
  const set = (k: keyof typeof state) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setState((p) => ({ ...p, [k]: e.target.value }));
  const toggleAmenity = (slug: string, on: boolean) => setState((p) => ({ ...p, amenities: on ? [...p.amenities, slug] : p.amenities.filter((a) => a !== slug) }));

  function apply(e: React.FormEvent) {
    e.preventDefault();
    const next = new URLSearchParams(sp.toString());
    FILTER_KEYS.forEach((k) => next.delete(k));
    next.delete("page");
    if (state.category) next.set("category", state.category);
    if (state.location.trim()) next.set("location", state.location.trim());
    const w = buildWindow(state.date, state.hour, state.duration);
    if (w) { next.set("startAt", w.startAt); next.set("endAt", w.endAt); }
    if (state.minCapacity) next.set("minCapacity", state.minCapacity);
    if (state.minPrice) next.set("minPrice", state.minPrice);
    if (state.maxPrice) next.set("maxPrice", state.maxPrice);
    if (state.minRating) next.set("minRating", state.minRating);
    if (state.amenities.length) next.set("amenities", state.amenities.join(","));
    router.push(`${pathname}?${next.toString()}`);
    onApplied?.();
  }

  function clear() {
    const next = new URLSearchParams(sp.toString());
    [...FILTER_KEYS, "page"].forEach((k) => next.delete(k));
    router.push(next.toString() ? `${pathname}?${next}` : pathname);
    onApplied?.();
  }

  const id = (n: string) => `${formId}-${n}`;
  return (
    <form onSubmit={apply} className="space-y-6">
      <div>
        <Label htmlFor={id("cat")}>Studio type</Label>
        <Select id={id("cat")} className="mt-2" value={state.category} onChange={set("category")}>
          <option value="">All types</option>
          {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor={id("loc")}>Location</Label>
        <Input id={id("loc")} className="mt-2" value={state.location} onChange={set("location")} placeholder="Area or city" />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Available on</legend>
        <div className="space-y-3">
          <Input aria-label="Date" type="date" min={todayInput()} value={state.date} onChange={set("date")} />
          <div className="grid grid-cols-2 gap-3">
            <Select aria-label="Start time" value={state.hour} onChange={set("hour")}>{BOOKING_START_HOURS.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}</Select>
            <Select aria-label="Duration" value={state.duration} onChange={set("duration")}>{[1, 2, 3, 4, 6, 8, 10, 12].map((h) => <option key={h} value={h}>{h} hr{h > 1 ? "s" : ""}</option>)}</Select>
          </div>
        </div>
      </fieldset>
      <div>
        <Label htmlFor={id("cap")}>People (minimum capacity)</Label>
        <Input id={id("cap")} className="mt-2" type="number" min={1} inputMode="numeric" value={state.minCapacity} onChange={set("minCapacity")} placeholder="Any" />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Hourly price (USD)</legend>
        <div className="grid grid-cols-2 gap-3">
          <Input aria-label="Minimum price" type="number" min={0} inputMode="numeric" value={state.minPrice} onChange={set("minPrice")} placeholder="Min" />
          <Input aria-label="Maximum price" type="number" min={0} inputMode="numeric" value={state.maxPrice} onChange={set("maxPrice")} placeholder="Max" />
        </div>
      </fieldset>
      <div>
        <Label htmlFor={id("rating")}>Rating</Label>
        <Select id={id("rating")} className="mt-2" value={state.minRating} onChange={set("minRating")}>
          <option value="">Any rating</option><option value="4.5">4.5 and up</option><option value="4">4.0 and up</option><option value="3">3.0 and up</option>
        </Select>
      </div>
      <fieldset>
        <legend className="mb-3 text-sm font-medium">Amenities</legend>
        <div className="grid grid-cols-1 gap-2.5">
          {AMENITIES.map((a) => (
            <label key={a.slug} className="flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox checked={state.amenities.includes(a.slug)} onCheckedChange={(c) => toggleAmenity(a.slug, c === true)} aria-label={a.label} />
              {a.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sticky bottom-0 -mx-1 flex gap-3 bg-background px-1 pb-1 pt-3">
        <Button type="submit" className="flex-1">Apply filters</Button>
        <Button type="button" variant="outline" onClick={clear}>Clear</Button>
      </div>
    </form>
  );
}

export function StudioFilters({ activeCount }: { activeCount: number }) {
  const [open, setOpen] = useState(false);
  const sp = useSearchParams();
  const formKey = FILTER_KEYS.map((k) => sp.get(k) ?? "").join("|");
  return (
    <>
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-2xl border bg-surface p-5 no-scrollbar">
          <h2 className="mb-5 !text-2xl">Filters</h2>
          <FilterForm key={formKey} formId="d" />
        </div>
      </aside>
      <div className="lg:hidden">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline"><SlidersHorizontal aria-hidden />Filters{activeCount > 0 && <span className="rounded-full bg-accent px-2 text-xs text-accent-foreground">{activeCount}</span>}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Filters</DialogTitle>
            <div className="mt-5"><FilterForm key={formKey} formId="m" onApplied={() => setOpen(false)} /></div>
            <DialogClose className="sr-only">Close filters</DialogClose>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
