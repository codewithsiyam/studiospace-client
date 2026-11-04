import Link from "next/link";
import type { Metadata } from "next";
import { ChevronLeft, ChevronRight, SearchX, Store, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/SectionHeading";
import { StudioGrid } from "@/components/studios/StudioGrid";
import { StudioFilters } from "@/components/studios/StudioFilters";
import { StudioSort } from "@/components/studios/StudioSort";
import { KeywordSearch } from "@/components/studios/KeywordSearch";
import { ApiError, serverFetch, type ApiMeta } from "@/lib/api";
import { CATEGORIES, amenityLabel, categoryLabel } from "@/lib/constants";
import { formatDateTime } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Studio } from "@/types/studio";

export const metadata: Metadata = { title: "Explore studios", description: "Search and filter creative studios by type, place, date, price and amenities." };
export const dynamic = "force-dynamic";

type RawParams = Record<string, string | string[] | undefined>;
const PAGE_SIZE = 9;
const ALLOWED = ["q", "category", "location", "minCapacity", "minPrice", "maxPrice", "minRating", "amenities", "startAt", "endAt", "sort", "page"];

function flatten(raw: RawParams) {
  const out: Record<string, string> = {};
  for (const k of ALLOWED) {
    const v = raw[k];
    const s = Array.isArray(v) ? v.join(",") : v;
    if (s) out[k] = s;
  }
  return out;
}

function href(params: Record<string, string>, patch: Record<string, string | null>) {
  const next = new URLSearchParams(params);
  for (const [k, v] of Object.entries(patch)) (v === null ? next.delete(k) : next.set(k, v));
  const s = next.toString();
  return s ? `/studios?${s}` : "/studios";
}

export default async function StudiosPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const params = flatten(await searchParams);
  const page = Math.max(1, Number(params.page) || 1);

  let studios: Studio[] = [];
  let meta: ApiMeta = { total: 0, totalPages: 1, page };
  let error: string | null = null;
  try {
    const res = await serverFetch<Studio[]>("/studios", { ...params, page, limit: PAGE_SIZE });
    studios = res.data;
    meta = res.meta ?? meta;
  } catch (e) {
    error = e instanceof ApiError && e.status === 400 ? e.message : "We could not load studios right now. Please try again in a moment.";
  }

  const filterKeys = ["category", "location", "minCapacity", "minPrice", "maxPrice", "minRating", "amenities", "startAt", "q"] as const;
  const chips: { label: string; remove: string[] }[] = [];
  if (params.q) chips.push({ label: `"${params.q}"`, remove: ["q"] });
  if (params.category) chips.push({ label: categoryLabel(params.category), remove: ["category"] });
  if (params.location) chips.push({ label: params.location, remove: ["location"] });
  if (params.startAt) chips.push({ label: `Free ${formatDateTime(params.startAt)}`, remove: ["startAt", "endAt"] });
  if (params.minCapacity) chips.push({ label: `${params.minCapacity}+ people`, remove: ["minCapacity"] });
  if (params.minPrice) chips.push({ label: `From $${params.minPrice}`, remove: ["minPrice"] });
  if (params.maxPrice) chips.push({ label: `Up to $${params.maxPrice}`, remove: ["maxPrice"] });
  if (params.minRating) chips.push({ label: `${params.minRating}+ stars`, remove: ["minRating"] });
  if (params.amenities) params.amenities.split(",").forEach((a) => chips.push({ label: amenityLabel(a), remove: ["amenities"] }));
  const activeCount = filterKeys.filter((k) => params[k]).length;
  const total = Number(meta.total ?? 0);
  const totalPages = Number(meta.totalPages ?? 1);

  return (
    <div className="container-page section-y">
      <PageHeader title="Find your creative space" description="Professional studios for photographers, filmmakers, podcasters, musicians and artists." />

      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center"><KeywordSearch /></div>

      <nav aria-label="Studio types" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        <Link href={href(params, { category: null, page: null })} className={cn(buttonVariants({ variant: params.category ? "outline" : "ink", size: "sm" }), "shrink-0")}>All</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={href(params, { category: c.slug, page: null })} aria-current={params.category === c.slug ? "true" : undefined} className={cn(buttonVariants({ variant: params.category === c.slug ? "ink" : "outline", size: "sm" }), "shrink-0")}>
            <c.icon aria-hidden />{c.short}
          </Link>
        ))}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[18.5rem_1fr]">
        <StudioFilters activeCount={activeCount} />
        <div className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {error ? "" : <><strong className="text-foreground">{total}</strong> {total === 1 ? "studio" : "studios"} found</>}
            </p>
            <div className="flex items-center gap-3"><StudioSort /></div>
          </div>

          {chips.length > 0 && (
            <ul className="mb-6 flex flex-wrap gap-2" aria-label="Active filters">
              {chips.map((c, i) => (
                <li key={c.label + i}>
                  <Link href={href(params, Object.fromEntries([...c.remove.map((k) => [k, null] as const), ["page", null] as const]))} className="inline-flex items-center gap-1.5 rounded-full border bg-surface px-3 py-1 text-xs font-medium hover:bg-muted" aria-label={`Remove filter ${c.label}`}>
                    {c.label}<X className="size-3" aria-hidden />
                  </Link>
                </li>
              ))}
              <li><Link href="/studios" className="inline-flex px-2 py-1 text-xs font-medium underline underline-offset-4">Clear all</Link></li>
            </ul>
          )}

          {error ? (
            <EmptyState icon={SearchX} title="Could not load studios" description={error} actions={<Button asChild variant="outline"><Link href="/studios">Reset search</Link></Button>} />
          ) : studios.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No studios match that search"
              description="Try removing a filter, widening the price range or choosing a different date. You can also explore a related type below."
              actions={
                <>
                  <Button asChild><Link href="/studios">Clear all filters</Link></Button>
                  {CATEGORIES.filter((c) => c.slug !== params.category).slice(0, 3).map((c) => <Button key={c.slug} asChild variant="outline"><Link href={`/studios?category=${c.slug}`}>{c.short}</Link></Button>)}
                </>
              }
            />
          ) : (
            <StudioGrid studios={studios} columns={3} />
          )}

          {totalPages > 1 && !error && (
            <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
              {page > 1 && <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={href(params, { page: String(page - 1) })}><ChevronLeft aria-hidden />Previous</Link>}
              <span className="px-3 text-sm text-muted-foreground">Page {page} of {totalPages}</span>
              {page < totalPages && <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={href(params, { page: String(page + 1) })}>Next<ChevronRight aria-hidden /></Link>}
            </nav>
          )}
        </div>
      </div>

      <section id="host" className="mt-16 scroll-mt-28 rounded-3xl bg-ink p-8 text-ink-foreground sm:p-12" aria-labelledby="host-cta">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 id="host-cta" className="!text-[var(--ink-foreground)]">Own a studio? Host your space</h2>
            <p className="mt-3 text-[var(--ink-foreground)]/75">List it in a few minutes, set your own hourly rate and rules, and approve every request yourself.</p>
          </div>
          <Button asChild size="lg"><Link href="/add-studio"><Store aria-hidden />Add your studio</Link></Button>
        </div>
      </section>
    </div>
  );
}
