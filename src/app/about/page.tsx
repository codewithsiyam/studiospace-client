import Link from "next/link";
import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/common/SectionHeading";

export const metadata: Metadata = { title: "About us", description: "Why StudioSpace exists and how it is built." };

export default function AboutPage() {
  return (
    <div className="container-page section-y">
      <PageHeader title="Where creativity finds its space" description="StudioSpace is a peer-to-peer marketplace for creative rooms: photo studios, sound stages, podcast lounges, music suites and art workshops." />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          ["For creators", "Photographers, filmmakers, podcasters and musicians get a straightforward way to find a room, see when it is free and ask for it."],
          ["For hosts", "Studio owners list their rooms, set their own rate and rules, and decide which requests to accept."],
          ["Built to be clear", "Prices are split into rental and deposit. Reviews come from completed bookings. Anything that is demo content is labelled."],
        ].map(([h, p]) => (
          <article key={h} className="rounded-2xl border bg-surface p-6"><h2 className="!text-2xl">{h}</h2><p className="mt-3 text-sm text-muted-foreground">{p}</p></article>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/studios" className={buttonVariants({ size: "lg" })}>Explore studios</Link>
        <Link href="/how-it-works" className={buttonVariants({ size: "lg", variant: "outline" })}>How it works</Link>
      </div>
    </div>
  );
}
