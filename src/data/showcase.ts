import type { Category } from "@/data/packages";

export const CATEGORY_IMAGES: Record<Category, string> = {
  birthday: "/images/birthday-hero.jpg",
  wedding: "/images/wedding-hero.jpg",
  anniversary: "/images/anniversary-hero.jpg",
  "love-story": "/images/love-story-hero.jpg",
  surprise: "/images/surprise-hero.jpg",
};

export const CELEBRATION_BANNER_IMAGE = "/images/celebration-flatlay.jpg";

export const TRUST_PILLARS = [
  {
    id: "mobile",
    title: "Mobile-first from 360px",
    description: "Every page is crafted to feel crisp and fast on phones first.",
  },
  {
    id: "privacy",
    title: "Private & noindex links",
    description: "Hidden from search engines, with optional passcode protection.",
  },
  {
    id: "hosting",
    title: "1-year hosting included",
    description: "Every Silver, Gold and Premium package stays online for a full year.",
  },
  {
    id: "whatsapp",
    title: "WhatsApp-first delivery",
    description: "Order, send photos, preview and confirm directly on WhatsApp.",
  },
] as const;

export interface OrbitFeature {
  readonly id: string;
  readonly side: "left" | "right";
  readonly title: string;
  readonly caption: string;
  readonly previewTag: string;
  readonly previewHeading: string;
  readonly previewBody: string;
}

export const ORBIT_FEATURES: readonly OrbitFeature[] = [
  {
    id: "countdown",
    side: "left",
    title: "IST Countdown",
    caption: "Live timer set to India Standard Time",
    previewTag: "Live Timer",
    previewHeading: "Counting down in IST",
    previewBody: "Days, hours, minutes and seconds synchronized to +05:30.",
  },
  {
    id: "story",
    side: "left",
    title: "Story & Timeline",
    caption: "Alternating chapters and milestone dates",
    previewTag: "Chapters",
    previewHeading: "Your story, beautifully paced",
    previewBody: "Highlight first meetings, favourite trips and milestone dates.",
  },
  {
    id: "gallery",
    side: "left",
    title: "Photo Lightbox",
    caption: "5 to 50 photos depending on package",
    previewTag: "Memories",
    previewHeading: "Swipe-ready gallery wall",
    previewBody: "Tap any photo for a full-screen keyboard & touch lightbox.",
  },
  {
    id: "maps",
    side: "left",
    title: "Events & Maps",
    caption: "Venue schedule with Google Maps links",
    previewTag: "Directions",
    previewHeading: "Every function in one place",
    previewBody: "Share times, venues and direct map links with guests.",
  },
  {
    id: "music",
    side: "right",
    title: "Tap-to-Play Music",
    caption: "Respects mobile browsers with mute toggle",
    previewTag: "Soundtrack",
    previewHeading: "Music starts only on tap",
    previewBody: "Use your own licensed song with a clean play & mute bar.",
  },
  {
    id: "gift",
    side: "right",
    title: "Gift Box Opening",
    caption: "Interactive lid with layered reveals",
    previewTag: "Interactive",
    previewHeading: "Tap to unwrap surprises",
    previewBody: "Reveal clues, wishes and notes one playful tap at a time.",
  },
  {
    id: "letters",
    side: "right",
    title: "Love Letters",
    caption: "Sealed envelope cards that open smoothly",
    previewTag: "Personal",
    previewHeading: "Open when you miss me",
    previewBody: "Private letters kept inside clean modal reading sheets.",
  },
  {
    id: "qr",
    side: "right",
    title: "QR & Share",
    caption: "Downloadable PNG QR + WhatsApp share",
    previewTag: "Instant Share",
    previewHeading: "Print or forward in one tap",
    previewBody: "Every guest opens the website instantly with no app required.",
  },
] as const;

export const STUDIO_BLOCKS = [
  { id: "countdown", label: "Countdown" },
  { id: "gallery", label: "Photo Gallery" },
  { id: "music", label: "Music" },
  { id: "surprise", label: "Surprise Reveal" },
  { id: "gift", label: "Gift Box" },
  { id: "letters", label: "Letters" },
  { id: "qr", label: "QR Code" },
] as const;

export type StudioBlockId = (typeof STUDIO_BLOCKS)[number]["id"];
