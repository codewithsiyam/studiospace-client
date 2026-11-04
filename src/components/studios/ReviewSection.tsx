"use client";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { UserAvatar } from "@/components/ui/avatar";
import { ApiError, apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-session";
import { formatDate } from "@/lib/formatters";
import { reviewSchema } from "@/lib/validations";
import { cn } from "@/lib/utils";
import type { Review } from "@/types/studio";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cn("size-4", n <= value ? "fill-accent text-accent" : "text-border")} aria-hidden />)}
    </span>
  );
}

export function ReviewSection({ studioId, initialReviews, rating, reviewCount }: { studioId: string; initialReviews: Review[]; rating: number; reviewCount: number }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState(initialReviews);
  const [summary, setSummary] = useState({ rating, reviewCount });
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return setBookingId(null);
    apiFetch<Review[]>(`/studios/${studioId}/reviews`).then((r) => setBookingId((r.meta?.reviewableBookingId as string | null) ?? null)).catch(() => undefined);
  }, [user, studioId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = reviewSchema.safeParse({ rating: stars, comment });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Check your review");
    setError(null);
    setSubmitting(true);
    try {
      const { data } = await apiFetch<{ review: Review; summary: { rating: number; reviewCount: number } }>(`/studios/${studioId}/reviews`, { method: "POST", body: { bookingId, rating: stars, comment: comment.trim() } });
      setReviews((r) => [data.review, ...r]);
      setSummary(data.summary);
      setBookingId(null);
      setStars(0);
      setComment("");
      toast.success("Thanks for your review");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Could not save your review");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="reviews-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="reviews-heading" className="!text-3xl">Reviews</h2>
        {summary.reviewCount > 0 && <p className="text-sm text-muted-foreground"><strong className="text-foreground">{summary.rating.toFixed(1)}</strong> average from {summary.reviewCount} review{summary.reviewCount === 1 ? "" : "s"}</p>}
      </div>

      {bookingId && (
        <form onSubmit={submit} className="mt-6 rounded-2xl border bg-surface p-5" noValidate>
          <p className="font-medium">You completed a booking here. How was it?</p>
          <div className="mt-3 flex gap-1" role="radiogroup" aria-label="Your rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setStars(n)} className="rounded p-1">
                <Star className={cn("size-7", n <= stars ? "fill-accent text-accent" : "text-border")} aria-hidden />
              </button>
            ))}
          </div>
          <Textarea className="mt-3" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share what worked well and what future guests should know" maxLength={1000} aria-label="Your review" />
          {error && <p className="mt-2 text-sm text-danger" role="alert">{error}</p>}
          <Button type="submit" className="mt-4" loading={submitting}>Post review</Button>
        </form>
      )}

      {reviews.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">No reviews yet. Reviews appear here after a guest completes a booking at this studio.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {reviews.map((r) => (
            <li key={r.id} className="rounded-2xl border bg-surface p-5">
              <div className="flex items-center gap-3">
                <UserAvatar src={r.userImage} name={r.userName} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">{r.userName}{r.isDemo && <Badge className="border-border bg-muted text-muted-foreground">Demo review</Badge>}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</p>
                </div>
                <Stars value={r.rating} />
              </div>
              <p className="mt-3 text-sm">{r.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
