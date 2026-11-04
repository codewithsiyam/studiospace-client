"use client";
import { Heart } from "lucide-react";
import { useWishlist } from "@/providers/AppProviders";
import { cn } from "@/lib/utils";

export function WishlistButton({ studioId, title, className }: { studioId: string; title: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const saved = has(studioId);
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); void toggle(studioId); }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved studios` : `Save ${title}`}
      className={cn("flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition hover:scale-105", className)}
    >
      <Heart className={cn("size-5 transition-colors", saved && "fill-danger text-danger")} aria-hidden />
    </button>
  );
}
