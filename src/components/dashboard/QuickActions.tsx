import Link from "next/link";
import { Compass, Inbox, PlusCircle, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const ACTIONS = [
  { href: "/add-studio", label: "Add new studio", icon: PlusCircle, primary: true },
  { href: "/studios", label: "Explore studios", icon: Compass },
  { href: "/host-requests", label: "Booking requests", icon: Inbox },
  { href: "/my-listings", label: "My listings", icon: Store },
];

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3">
      {ACTIONS.map(({ href, label, icon: Icon, primary }) => (
        <Link key={href} href={href} className={buttonVariants({ variant: primary ? "default" : "outline" })}><Icon />{label}</Link>
      ))}
    </div>
  );
}
