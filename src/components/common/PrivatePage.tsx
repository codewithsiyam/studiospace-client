"use client";

import { useRequireAuth } from "@/hooks/use-session";
import { PageSkeleton } from "@/components/common/LoadingSkeleton";

type User = NonNullable<ReturnType<typeof useRequireAuth>["user"]>;

/** Wraps private pages: shows a skeleton while the session loads, redirects to login if it is gone. */
export function PrivatePage({ children }: { children: (user: User) => React.ReactNode }) {
  const { user, isPending } = useRequireAuth();
  if (isPending || !user) return <PageSkeleton />;
  return <>{children(user)}</>;
}
