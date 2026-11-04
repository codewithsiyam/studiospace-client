"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export function useAuth() {
  const { data, isPending } = useSession();
  return { user: data?.user ?? null, isPending, isAuthenticated: Boolean(data?.user) };
}

/** Private pages: the proxy already blocks cookie-less visits; this also handles expired sessions. */
export function useRequireAuth() {
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (!auth.isPending && !auth.isAuthenticated) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [auth.isPending, auth.isAuthenticated, router, pathname]);
  return auth;
}
