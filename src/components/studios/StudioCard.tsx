import Link from "next/link";
import { MapPin, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SmartImage } from "@/components/common/SmartImage";
import { StatusBadge } from "@/components/common/StatusBadge";
import { WishlistButton } from "./WishlistButton";
import { categoryLabel } from "@/lib/constants";
import { formatCurrency, formatRating } from "@/lib/formatters";
import type { Studio } from "@/types/studio";
import { cn } from "@/lib/utils";

export function StudioCard({ studio, priority }: { studio: Studio; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <Link href={`/studios/${studio.id}`} tabIndex={-1} aria-hidden>
          <SmartImage src={studio.imageUrl} alt="" priority={priority} wrapperClassName="aspect-[4/3]" className="transition-transform duration-500 group-hover:scale-105" />
        </Link>
        <Badge className="absolute left-3 top-3 border-transparent bg-background/90 text-foreground backdrop-blur">{categoryLabel(studio.category)}</Badge>
        <WishlistButton studioId={studio.id} title={studio.title} className="absolute right-3 top-3" />
        <Badge className="absolute bottom-3 left-3 border-transparent bg-ink text-ink-foreground">
          <Star className="size-3 fill-accent text-accent" aria-hidden />
          <span className="sr-only">Rating </span>{formatRating(studio.rating)}
          {studio.reviewCount > 0 && <span className="font-normal opacity-80">({studio.reviewCount})</span>}
        </Badge>
        {studio.status === "inactive" && <StatusBadge status="inactive" className="absolute bottom-3 right-3" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-xl"><Link href={`/studios/${studio.id}`} className="hover:underline">{studio.title}</Link></h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0" aria-hidden /><span className="line-clamp-1">{studio.location.address}, {studio.location.city}</span></p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><Users className="size-4 shrink-0" aria-hidden />Up to {studio.maxCapacity} people</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p><span className="text-2xl font-semibold">{formatCurrency(studio.hourlyRate)}</span><span className="text-sm text-muted-foreground"> / hr</span></p>
          <Link href={`/studios/${studio.id}`} className={cn(buttonVariants({ variant: "ink", size: "sm" }))}>View Details</Link>
        </div>
      </div>
    </article>
  );
}
