import Link from "next/link";
import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/common/SectionHeading";

export const metadata: Metadata = { title: "How it works", description: "How booking requests and hosting work on StudioSpace." };

const GUEST = [
  ["Discover a space", "Search by place, category, date, price and amenities. Filters live in the address bar, so you can share any search."],
  ["Check the calendar", "Each studio shows time slots that are already confirmed. Pick a free day and start time."],
  ["Send a request", "Choose your hours and group size. The price breakdown shows the rental subtotal and the security deposit separately. Your request starts as Pending."],
  ["Wait for the host", "The host confirms or declines. You can cancel a Pending request yourself from My Bookings."],
  ["Create, then review", "After the host marks the session Completed you can leave a review for that booking."],
];
const HOST = [
  ["List your studio", "Add photos, amenities, capacity, rules and your hourly rate. Switch a listing to Inactive any time to stop new requests."],
  ["Review requests", "The Booking Requests page shows each request with guest, hours, group size and purpose."],
  ["Confirm or decline", "Confirming re-checks the calendar on the server. If another booking was confirmed for that time, you are told and nothing changes."],
  ["Close the loop", "Mark finished sessions Completed so guests can review them."],
];

function Steps({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className="rounded-3xl border bg-surface p-6 sm:p-8">
      <h2 className="!text-3xl">{title}</h2>
      <ol className="mt-6 space-y-6">
        {items.map(([h, p], i) => (
          <li key={h} className="flex gap-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-ink-foreground" aria-hidden>{i + 1}</span>
            <div><h3 className="text-lg font-semibold">{h}</h3><p className="mt-1 text-sm text-muted-foreground">{p}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="container-page section-y">
      <PageHeader title="How StudioSpace works" description="StudioSpace is request based: a booking is only confirmed once the host accepts it." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Steps title="For creators" items={GUEST} />
        <Steps title="For hosts" items={HOST} />
      </div>
      <p className="mt-8 max-w-3xl rounded-2xl bg-muted p-5 text-sm text-muted-foreground">
        StudioSpace does not collect payments in this version. Totals are estimates, and any payment or deposit is arranged directly between host and guest.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/studios" className={buttonVariants({ size: "lg" })}>Explore studios</Link>
        <Link href="/add-studio" className={buttonVariants({ size: "lg", variant: "outline" })}>List your studio</Link>
      </div>
    </div>
  );
}
