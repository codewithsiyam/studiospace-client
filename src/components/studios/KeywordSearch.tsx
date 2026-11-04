"use client";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function KeywordSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  return (
    <form
      role="search"
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const next = new URLSearchParams(sp.toString());
        if (q.trim()) next.set("q", q.trim()); else next.delete("q");
        next.delete("page");
        router.push(next.toString() ? `${pathname}?${next}` : pathname);
      }}
    >
      <label htmlFor="kw" className="sr-only">Search studios by keyword</label>
      <Input id="kw" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, area or equipment" className="rounded-full" />
      <Button type="submit" aria-label="Search"><Search aria-hidden /><span className="hidden sm:inline">Search</span></Button>
    </form>
  );
}
