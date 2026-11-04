import { Check } from "lucide-react";
import { amenityLabel } from "@/lib/constants";

export function StudioAmenities({ amenities }: { amenities: string[] }) {
  if (!amenities.length) return <p className="text-sm text-muted-foreground">The host has not listed any amenities yet.</p>;
  return (
    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {amenities.map((a) => (
        <li key={a} className="flex items-center gap-3 text-sm"><span className="flex size-6 items-center justify-center rounded-full bg-teal/15 text-teal"><Check className="size-3.5" strokeWidth={3} aria-hidden /></span>{amenityLabel(a)}</li>
      ))}
    </ul>
  );
}
