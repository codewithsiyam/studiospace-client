export type CategorySlug = "photo-studio" | "sound-stage" | "podcast-lounge" | "music-suite" | "art-workshop";
export type ActivitySlug = "photography" | "filming" | "podcasting" | "music-recording" | "workshop";

export interface Studio {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerImage: string | null;
  ownerEmail?: string;
  title: string;
  category: CategorySlug;
  description: string;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: { address: string; city: string; state: string; country: string };
  imageUrl: string;
  images: string[];
  amenities: string[];
  rules: string[];
  rating: number;
  reviewCount: number;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
  pendingRequests?: number;
}

export interface StudioDetail extends Studio {
  isOwner: boolean;
  host: { id: string; name: string; image: string | null; activeListings: number };
}

export interface Review {
  id: string;
  studioId: string;
  userName: string;
  userImage: string | null;
  rating: number;
  comment: string;
  isDemo: boolean;
  createdAt: string;
}

export interface CategoryCount {
  slug: CategorySlug;
  label: string;
  count: number;
}

export interface MatchResult {
  activity: ActivitySlug;
  primaryCategory: CategorySlug;
  matches: { category: CategorySlug; label: string; total: number; studios: Studio[] }[];
}

export interface AvailabilitySlot {
  startAt: string;
  endAt: string;
}
