"use client";

import { PrivatePage } from "@/components/common/PrivatePage";
import { PageHeader } from "@/components/common/SectionHeading";
import { BookingsView } from "@/components/bookings/BookingsView";

export default function HostRequestsPage() {
  return (
    <PrivatePage>
      {() => (
        <div className="container-page section-y">
          <PageHeader title="Booking requests" description="Requests for your studios. Confirming re-checks the calendar on the server, so two bookings can never overlap." />
          <BookingsView mode="host" />
        </div>
      )}
    </PrivatePage>
  );
}
