import { UserAvatar } from "@/components/ui/avatar";
import type { StudioDetail } from "@/types/studio";

export function StudioHostCard({ host }: { host: StudioDetail["host"] }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-surface p-5">
      <UserAvatar src={host.image} name={host.name} className="size-14 text-base" />
      <div>
        <p className="text-sm text-muted-foreground">Hosted by</p>
        <p className="font-display text-xl">{host.name}</p>
        <p className="text-sm text-muted-foreground">{host.activeListings} active listing{host.activeListings === 1 ? "" : "s"} on StudioSpace</p>
      </div>
    </div>
  );
}
