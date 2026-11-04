"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ACCOUNT_LINKS, useLogout } from "./UserDropdown";
import { ApertureMark } from "@/components/common/Logo";

export function MobileNavigation({ authenticated }: { authenticated: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const logout = useLogout();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu"><Menu className="size-6" /></Button>
      </DialogTrigger>
      <DialogContent side="right" className="flex flex-col">
        <DialogTitle className="flex items-center gap-2 text-xl"><ApertureMark className="size-6" />Menu</DialogTitle>
        <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={isActive(l.href) ? "page" : undefined} className={cn("rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-muted", isActive(l.href) && "bg-muted")}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 border-t pt-4">
          {authenticated ? (
            <div className="flex flex-col gap-1">
              {ACCOUNT_LINKS.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"><Icon className="size-4 text-muted-foreground" aria-hidden />{label}</Link>
              ))}
              <button onClick={() => { close(); void logout(); }} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"><LogOut className="size-4 text-muted-foreground" aria-hidden />Logout</button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Button asChild variant="outline"><Link href="/login" onClick={close}>Login</Link></Button>
              <Button asChild><Link href="/register" onClick={close}>Register</Link></Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
