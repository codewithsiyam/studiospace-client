"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-session";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./MobileNavigation";
import { ThemeToggle } from "./ThemeToggle";
import { UserDropdown } from "./UserDropdown";

export function Navbar() {
  const pathname = usePathname();
  const { user, isPending } = useAuth();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={cn("relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", isActive(l.href) && "text-foreground after:absolute after:inset-x-4 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent")}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden min-w-[11.5rem] items-center justify-end gap-2 md:flex">
            {isPending ? (
              <Skeleton className="h-11 w-28 rounded-full" />
            ) : user ? (
              <UserDropdown user={user} />
            ) : (
              <>
                <Button asChild variant="ghost" size="sm"><Link href="/login">Login</Link></Button>
                <Button asChild size="sm"><Link href="/register">Register</Link></Button>
              </>
            )}
          </div>
          <MobileNavigation authenticated={Boolean(user)} />
        </div>
      </div>
    </header>
  );
}
