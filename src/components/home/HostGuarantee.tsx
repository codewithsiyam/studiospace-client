import { BadgeCheck, FileText, LayoutDashboard, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const ITEMS = [
  { icon: FileText, title: "Liability clarity", text: "Every listing shows its security deposit and the host's studio rules before you send a request, so expectations are agreed up front." },
  { icon: BadgeCheck, title: "Accountable profiles", text: "Listings and bookings are tied to registered accounts, so hosts always know who is asking and guests know who they are booking with." },
  { icon: Wrench, title: "Equipment transparency", text: "Hosts list the lighting, audio and camera equipment they provide. Check the amenity list before you book." },
  { icon: LayoutDashboard, title: "Host support tools", text: "A command center for listings and requests lets hosts confirm or decline in a click, and guests can cancel pending requests any time." },
];

export function HostGuarantee() {
  return (
    <section className="section-y bg-ink text-ink-foreground" aria-labelledby="guarantee-heading">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <h2 id="guarantee-heading" className="!text-[var(--ink-foreground)]">Host guarantee and creator support</h2>
          <p className="mt-3 text-[var(--ink-foreground)]/75">What StudioSpace actually provides today. We do not offer insurance or ID verification, so we do not claim them.</p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((i) => (
            <li key={i.title} className="rounded-2xl border border-[var(--ink-foreground)]/15 p-6">
              <i.icon className="mb-4 size-6 text-accent" aria-hidden />
              <h3 className="text-xl !text-[var(--ink-foreground)]">{i.title}</h3>
              <p className="mt-2 text-sm text-[var(--ink-foreground)]/75">{i.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
