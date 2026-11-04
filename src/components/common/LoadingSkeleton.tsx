import { Skeleton } from "@/components/ui/skeleton";

export function StudioCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-surface" aria-hidden>
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="mt-4 h-10 w-full rounded-full" />
      </div>
    </div>
  );
}

export function StudioGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading studios">
      {Array.from({ length: count }, (_, i) => <StudioCardSkeleton key={i} />)}
    </div>
  );
}

export function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex gap-4 rounded-2xl border bg-surface p-4">
          <Skeleton className="h-24 w-32 shrink-0" />
          <div className="flex-1 space-y-3"><Skeleton className="h-5 w-1/2" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/3" /></div>
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="container-page section-y" role="status" aria-label="Loading page">
      <Skeleton className="h-12 w-72" />
      <Skeleton className="mt-4 h-5 w-96 max-w-full" />
      <div className="mt-10"><StudioGridSkeleton /></div>
    </div>
  );
}
