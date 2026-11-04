"use client";

import { PrivatePage } from "@/components/common/PrivatePage";
import { PageHeader } from "@/components/common/SectionHeading";
import { BookingsView } from "@/components/bookings/BookingsView";

export default function MyBookingsPage() {
  return (
    <PrivatePage>
      {() => (
        <div className="container-page section-y">
          <PageHeader title="My bookings" description="Requests you have sent. A request is confirmed only after the host accepts it." />
          <BookingsView mode="guest" />
        </div>
      )}
    </PrivatePage>
  );
}
