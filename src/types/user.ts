export interface DashboardSummary {
  user: { id: string; name: string; email: string; image: string | null };
  host: {
    totalListings: number;
    activeListings: number;
    inactiveListings: number;
    pendingRequests: number;
    upcomingConfirmed: number;
    confirmedHoursNext30Days: number;
  };
  guest: { activeBookings: number; completedBookings: number; totalBookings: number; savedStudios: number };
  recentActivity: {
    id: string;
    kind: "host-request" | "my-booking";
    status: string;
    studioTitle: string;
    otherParty: string;
    startAt: string;
    at: string;
  }[];
}
