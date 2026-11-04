"use client";
import * as A from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

export function UserAvatar({ src, name, className }: { src?: string | null; name?: string | null; className?: string }) {
  const initials = (name ?? "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?";
  return (
    <A.Root className={cn("inline-flex size-9 shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-ink text-xs font-bold text-ink-foreground", className)}>
      {src ? <A.Image src={src} alt="" referrerPolicy="no-referrer" className="size-full object-cover" /> : null}
      <A.Fallback delayMs={src ? 400 : 0}>{initials}</A.Fallback>
    </A.Root>
  );
}
