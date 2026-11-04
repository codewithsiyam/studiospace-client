import { CalendarClock, CheckCircle2, Clapperboard, Search } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const STEPS = [
  { icon: Search, title: "Discover spaces", text: "Search by place, type, date and group size. Filters stay in the link so you can share your search." },
  { icon: CalendarClock, title: "Select shoot hours", text: "Pick a day on the availability calendar. Hours already confirmed for someone else are marked unavailable." },
  { icon: CheckCircle2, title: "Request your booking", text: "Send a request with a price breakdown. It stays Pending until the host confirms. No payment is taken on StudioSpace." },
  { icon: Clapperboard, title: "Create and produce", text: "Once confirmed, the slot is yours and the host's contact details are shared. Track everything in My Bookings." },
];

export function BookingSteps() {
  return (
    <section className="section-y" aria-labelledby="steps-heading">
      <div className="container-page">
        <SectionHeading title="How booking works" description="Four steps from search to set. Every request is reviewed by the studio's host." />
        <span id="steps-heading" className="sr-only">How booking works</span>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex flex-col rounded-2xl border bg-surface p-6">
              <span className="mb-5 flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-full bg-ink text-ink-foreground"><s.icon className="size-5" aria-hidden /></span>
                <span className="font-display text-4xl text-border" aria-hidden>{i + 1}</span>
              </span>
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
