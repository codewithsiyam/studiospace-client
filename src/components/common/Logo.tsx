import Link from "next/link";
import { cn } from "@/lib/utils";

/** Aperture mark: six blades around an amber light. Uses currentColor so it works on light and dark. */
export function ApertureMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-8", className)}>
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth="1.8" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path key={deg} d="M16 1.8 L24.4 15.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${deg} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="3.4" fill="#E9A75B" />
    </svg>
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5 text-foreground", className)} aria-label="StudioSpace home">
      <ApertureMark />
      <span className="font-display text-[1.6rem] font-medium leading-none tracking-tight">StudioSpace</span>
    </Link>
  );
}
