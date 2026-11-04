"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarCheck, ChevronDown, Heart, Inbox, LayoutDashboard, LogOut, PlusCircle, Store } from "lucide-react";
import { toast } from "sonner";
import { signOut } from "@/lib/auth-client";
import { UserAvatar } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const ACCOUNT_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/add-studio", label: "Add New Studio", icon: PlusCircle },
  { href: "/my-listings", label: "My Studio Listings", icon: Store },
  { href: "/host-requests", label: "Booking Requests", icon: Inbox },
  { href: "/my-bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/saved", label: "Saved Studios", icon: Heart },
] as const;

export function useLogout() {
  const router = useRouter();
  return async () => {
    const { error } = await signOut();
    if (error) return void toast.error(error.message ?? "Could not log out. Please try again.");
    toast.success("You have been logged out");
    router.push("/");
    router.refresh();
  };
}

export function UserDropdown({ user }: { user: { name: string; email: string; image?: string | null } }) {
  const logout = useLogout();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex h-11 items-center gap-2 rounded-full border bg-surface py-1 pl-1 pr-3 transition-colors hover:bg-muted" aria-label="Open account menu">
        <UserAvatar src={user.image} name={user.name} className="size-9" />
        <span className="hidden max-w-28 truncate text-sm font-semibold lg:block">{user.name.split(" ")[0]}</span>
        <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ACCOUNT_LINKS.map(({ href, label, icon: Icon }) => (
          <DropdownMenuItem key={href} asChild>
            <Link href={href}><Icon aria-hidden />{label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void logout()}><LogOut aria-hidden />Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
