"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Toaster } from "sonner";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-session";

interface WishlistContextValue {
  has: (id: string) => boolean;
  toggle: (id: string) => Promise<void>;
}
const WishlistContext = createContext<WishlistContextValue | null>(null);

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside AppProviders");
  return ctx;
}

function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const [ids, setIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isPending) return;
    if (!user) return setIds(new Set());
    apiFetch<string[]>("/wishlist/ids")
      .then((r) => setIds(new Set(r.data)))
      .catch(() => undefined);
  }, [user, isPending]);

  const toggle = useCallback(
    async (id: string) => {
      if (!user) {
        toast("Log in to save studios", { action: { label: "Log in", onClick: () => router.push("/login") } });
        return;
      }
      const saved = ids.has(id);
      setIds((prev) => {
        const next = new Set(prev);
        if (saved) next.delete(id);
        else next.add(id);
        return next;
      });
      try {
        await apiFetch(`/wishlist/${id}`, { method: saved ? "DELETE" : "POST" });
        toast.success(saved ? "Removed from saved studios" : "Saved to your studios");
      } catch (err) {
        setIds((prev) => {
          const next = new Set(prev);
          if (saved) next.add(id);
          else next.delete(id);
          return next;
        });
        toast.error(err instanceof Error ? err.message : "Could not update saved studios");
      }
    },
    [user, ids, router],
  );

  const value = useMemo(() => ({ has: (id: string) => ids.has(id), toggle }), [ids, toggle]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return <Toaster theme={resolvedTheme === "dark" ? "dark" : "light"} position="top-center" richColors closeButton toastOptions={{ duration: 4500 }} />;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="studiospace-theme" disableTransitionOnChange>
      <WishlistProvider>{children}</WishlistProvider>
      <ThemedToaster />
    </ThemeProvider>
  );
}
