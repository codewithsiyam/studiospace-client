export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface BookingHistoryEntry {
  status: BookingStatus;
  at: string;
  byId: string;
  byRole: "guest" | "host" | "system";
  note?: string;
}

export interface Booking {
  id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  studioCity: string;
  guestId: string;
  guestName: string;
  ownerId: string;
  ownerName: string;
  startAt: string;
  endAt: string;
  timeZone: string;
  attendees: number;
  purpose: string;
  durationHours: number;
  hourlyRate: number;
  rentalSubtotal: number;
  securityDeposit: number;
  estimatedTotal: number;
  status: BookingStatus;
  cancelledBy?: "guest" | "host" | "system";
  statusHistory: BookingHistoryEntry[];
  createdAt: string;
  updatedAt: string;
  role: "guest" | "host" | null;
  contactEmail?: string;
  permissions: {
    canCancel: boolean;
    canConfirm: boolean;
    canDecline: boolean;
    canHostCancel: boolean;
    canComplete: boolean;
    canReview: boolean;
  };
}
