import { Camera, Clapperboard, Mic, Music2, Palette, type LucideIcon } from "lucide-react";
import type { ActivitySlug, CategorySlug } from "@/types/studio";

export const SITE_NAME = "StudioSpace";
export const TAGLINE = "Find your space. Create your vision.";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
] as const;

export const CATEGORIES: { slug: CategorySlug; label: string; short: string; blurb: string; image: string; icon: LucideIcon }[] = [
  { slug: "photo-studio", label: "Photo Studios", short: "Photo Studio", blurb: "Cyc walls, daylight rooms and portrait sets.", image: "/images/categories/photo-studio.svg", icon: Camera },
  { slug: "sound-stage", label: "Sound Stages", short: "Sound Stage", blurb: "Blackout stages for film, video and virtual production.", image: "/images/categories/sound-stage.svg", icon: Clapperboard },
  { slug: "podcast-lounge", label: "Podcast Rooms", short: "Podcast Lounge", blurb: "Treated rooms with mics, cameras and comfortable seating.", image: "/images/categories/podcast-lounge.svg", icon: Mic },
  { slug: "music-suite", label: "Music Suites", short: "Music Suite", blurb: "Recording, mixing and rehearsal rooms.", image: "/images/categories/music-suite.svg", icon: Music2 },
  { slug: "art-workshop", label: "Art Workshops", short: "Art Workshop", blurb: "Bright, flexible spaces for classes and making.", image: "/images/categories/art-workshop.svg", icon: Palette },
];

export const categoryLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.short ?? slug;
export const categoryImage = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.image ?? "/images/categories/other.svg";

export const ACTIVITIES: { slug: ActivitySlug; label: string; hint: string }[] = [
  { slug: "photography", label: "Photography", hint: "Portraits, product, fashion" },
  { slug: "filming", label: "Filming", hint: "Shorts, ads, virtual production" },
  { slug: "podcasting", label: "Podcasting", hint: "Interviews and video podcasts" },
  { slug: "music-recording", label: "Music recording", hint: "Tracking, mixing, rehearsal" },
  { slug: "workshop", label: "Workshop or class", hint: "Art, craft and group sessions" },
];

export const AMENITIES: { slug: string; label: string }[] = [
  { slug: "lighting-equipment", label: "Lighting Equipment" },
  { slug: "camera-equipment", label: "Camera Equipment" },
  { slug: "soundproofing", label: "Soundproofing" },
  { slug: "green-screen", label: "Green Screen" },
  { slug: "cyclorama-wall", label: "Cyclorama Wall" },
  { slug: "backdrops", label: "Backdrop Rolls" },
  { slug: "air-conditioning", label: "Air Conditioning" },
  { slug: "wifi", label: "Wi-Fi" },
  { slug: "parking", label: "Parking" },
  { slug: "makeup-room", label: "Makeup Room" },
  { slug: "dressing-room", label: "Dressing Room" },
  { slug: "editing-suite", label: "Editing Suite" },
  { slug: "recording-equipment", label: "Recording Equipment" },
  { slug: "kitchenette", label: "Kitchenette" },
  { slug: "power-backup", label: "Power Backup" },
  { slug: "accessible-entrance", label: "Accessible Entrance" },
];
export const amenityLabel = (slug: string) => AMENITIES.find((a) => a.slug === slug)?.label ?? slug;

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "rating", label: "Highest rated" },
] as const;

export const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-warning/15 text-warning border-warning/30",
  Confirmed: "bg-success/15 text-success border-success/30",
  Completed: "bg-teal/15 text-teal border-teal/30",
  Cancelled: "bg-danger/10 text-danger border-danger/30",
  active: "bg-success/15 text-success border-success/30",
  inactive: "bg-muted text-muted-foreground border-border",
};

export const BOOKING_START_HOURS = Array.from({ length: 16 }, (_, i) => i + 7); // 07:00 to 22:00
export const MAX_BOOKING_HOURS = 12;
export const MAX_ADVANCE_DAYS = 180;
