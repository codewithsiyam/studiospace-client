import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, ScrollText, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AvailabilityCalendar } from "@/components/bookings/AvailabilityCalendar";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ReviewSection } from "@/components/studios/ReviewSection";
import { ShareButton } from "@/components/studios/ShareButton";
import { StudioAmenities } from "@/components/studios/StudioAmenities";
import { StudioBookingSidebar } from "@/components/studios/StudioBookingSidebar";
import { StudioGallery } from "@/components/studios/StudioGallery";
import { StudioHostCard } from "@/components/studios/StudioHostCard";
import { WishlistButton } from "@/components/studios/WishlistButton";
import { ApiError, serverFetch } from "@/lib/api";
import { categoryLabel } from "@/lib/constants";
import { formatCurrency, formatLocation, formatRating } from "@/lib/formatters";
import type { Review, StudioDetail } from "@/types/studio";

export const dynamic = "force-dynamic";

async function load(id: string) {
  try {
    const [studio, reviews] = await Promise.all([serverFetch<StudioDetail>(`/studios/${id}`), serverFetch<Review[]>(`/studios/${id}/reviews`, { limit: 10 })]);
    return { studio: studio.data, reviews: reviews.data };
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400)) return null;
    throw e;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  try {
    const { data } = await serverFetch<StudioDetail>(`/studios/${id}`);
    return { title: data.title, description: data.description.slice(0, 155), openGraph: { title: data.title, description: data.description.slice(0, 155) } };
  } catch {
    return { title: "Studio" };
  }
}

export default async function StudioDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const loaded = await load(id);
  if (!loaded) notFound();
  const { studio, reviews } = loaded;
  const gallery = Array.from(new Set([studio.imageUrl, ...studio.images]));

  return (
    <div className="container-page pb-28 pt-8 lg:pb-16">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
        <Link href="/studios" className="hover:text-foreground">Studios</Link> / <Link href={`/studios?category=${studio.category}`} className="hover:text-foreground">{categoryLabel(studio.category)}</Link>
      </nav>

      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge className="border-border bg-muted">{categoryLabel(studio.category)}</Badge>
            {studio.status === "inactive" && <StatusBadge status="inactive" />}
          </div>
          <h1 className="!text-4xl sm:!text-5xl">{studio.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{formatLocation(studio.location)}</span>
            <span className="flex items-center gap-1.5"><Star className="size-4 fill-accent text-accent" aria-hidden /><strong className="text-foreground">{formatRating(studio.rating)}</strong>{studio.reviewCount > 0 ? ` (${studio.reviewCount} review${studio.reviewCount === 1 ? "" : "s"})` : " (no reviews yet)"}</span>
            <span className="flex items-center gap-1.5"><Users className="size-4" aria-hidden />Up to {studio.maxCapacity} people</span>
          </p>
        </div>
        <div className="flex items-center gap-2"><ShareButton title={studio.title} /><WishlistButton studioId={studio.id} title={studio.title} className="border" /></div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <div className="min-w-0 space-y-12">
          <StudioGallery images={gallery} title={studio.title} />

          <section aria-labelledby="about-h">
            <h2 id="about-h" className="!text-3xl">About this space</h2>
            <p className="mt-4 whitespace-pre-line text-muted-foreground">{studio.description}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[["Hourly rate", formatCurrency(studio.hourlyRate)], ["Security deposit", formatCurrency(studio.securityDeposit)], ["Capacity", `${studio.maxCapacity} people`]].map(([k, v]) => (
                <div key={k} className="rounded-xl border bg-surface p-4"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="mt-1 text-lg font-semibold">{v}</dd></div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="amen-h"><h2 id="amen-h" className="mb-5 !text-3xl">Amenities and equipment</h2><StudioAmenities amenities={studio.amenities} /></section>

          <section aria-labelledby="rules-h">
            <h2 id="rules-h" className="mb-5 !text-3xl">Studio rules</h2>
            {studio.rules.length ? (
              <ul className="space-y-3">{studio.rules.map((r) => <li key={r} className="flex gap-3 text-sm"><ScrollText className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />{r}</li>)}</ul>
            ) : <p className="text-sm text-muted-foreground">The host has not added house rules. Ask before you book if you have special requirements.</p>}
          </section>

          <section aria-labelledby="avail-h">
            <h2 id="avail-h" className="!text-3xl">Availability</h2>
            <p className="mb-5 mt-2 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="size-4" aria-hidden />Based on confirmed bookings. Pending requests do not block a slot until the host confirms.</p>
            <div className="max-w-md rounded-2xl border bg-surface p-5"><AvailabilityCalendar studioId={studio.id} selectedDate={null} /></div>
          </section>

          <StudioHostCard host={studio.host} />
          <ReviewSection studioId={studio.id} initialReviews={reviews} rating={studio.rating} reviewCount={studio.reviewCount} />
        </div>
        <StudioBookingSidebar studio={studio} />
      </div>
    </div>
  );
}
