"use client";
import { useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SmartImage } from "@/components/common/SmartImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { ACTIVITIES } from "@/lib/constants";
import { formatCurrency, formatRating } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { ActivitySlug, MatchResult } from "@/types/studio";

/** Creative Studio Match: no AI service. The activity maps to categories on the server, and the studios shown are real listings. */
export function StudioMatch() {
  const [active, setActive] = useState<ActivitySlug | null>(null);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function choose(slug: ActivitySlug) {
    setActive(slug);
    setLoading(true);
    setError(null);
    try {
      setResult((await apiFetch<MatchResult>("/studios/match", { query: { activity: slug } })).data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load matches");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section-y" aria-labelledby="match-heading">
      <div className="container-page">
        <SectionHeading title="What are you making?" description="Tell us your plan and we will show the studio types that fit, using the listings that are live today." />
        <span id="match-heading" className="sr-only">Creative Studio Match</span>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an activity">
          {ACTIVITIES.map((a) => (
            <button key={a.slug} type="button" onClick={() => void choose(a.slug)} aria-pressed={active === a.slug} className={cn("rounded-full border px-5 py-3 text-left transition-colors hover:bg-muted", active === a.slug && "border-accent bg-accent text-accent-foreground hover:bg-accent")}>
              <span className="block text-sm font-semibold">{a.label}</span>
              <span className={cn("block text-xs", active === a.slug ? "text-accent-foreground/80" : "text-muted-foreground")}>{a.hint}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 min-h-8" aria-live="polite">
          {loading && <div className="grid gap-4 sm:grid-cols-3"><Skeleton className="h-52" /><Skeleton className="h-52" /><Skeleton className="h-52" /></div>}
          {error && <p className="text-sm text-danger" role="alert">{error}</p>}
          {!loading && result && (
            <div className="space-y-8">
              {result.matches.map((m, idx) => (
                <div key={m.category}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-2xl">{idx === 0 && <Sparkles className="size-5 text-accent" aria-hidden />}{m.label}<span className="text-sm font-normal text-muted-foreground">{idx === 0 ? "Best match" : "Also works"}, {m.total} available</span></h3>
                    <Link href={`/studios?category=${m.category}`} className={buttonVariants({ variant: "outline", size: "sm" })}>See all {m.label}</Link>
                  </div>
                  {m.studios.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No listings in this category yet.</p>
                  ) : (
                    <ul className="grid gap-4 sm:grid-cols-3">
                      {m.studios.map((s) => (
                        <li key={s.id}>
                          <Link href={`/studios/${s.id}`} className="flex h-full gap-3 rounded-xl border bg-surface p-3 transition-shadow hover:shadow-md">
                            <SmartImage src={s.imageUrl} alt="" wrapperClassName="size-20 shrink-0 rounded-lg" />
                            <span className="min-w-0">
                              <span className="line-clamp-1 font-semibold">{s.title}</span>
                              <span className="block text-sm text-muted-foreground">{s.location.city} · {formatRating(s.rating)} rating</span>
                              <span className="text-sm font-semibold">{formatCurrency(s.hourlyRate)} / hr</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
          {!loading && !result && !error && <p className="text-sm text-muted-foreground">Pick an activity above to see matching studios.</p>}
        </div>
        {result && <Button variant="ghost" size="sm" className="mt-4" onClick={() => { setResult(null); setActive(null); }}>Clear match</Button>}
      </div>
    </section>
  );
}
