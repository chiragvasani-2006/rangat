import { OCCASION_MAP, type OccasionId, type OccasionTheme } from "@/data/brand";
import { PACKAGES, type Category, type Package, type Tier } from "@/data/packages";

const CATEGORY_TO_OCCASION: Record<Category, OccasionId> = {
  birthday: "birthday",
  wedding: "wedding",
  anniversary: "anniversary",
  "love-story": "love",
  surprise: "surprise",
};

export const CATEGORIES: readonly Category[] = [
  "birthday",
  "wedding",
  "anniversary",
  "love-story",
  "surprise",
] as const;

export const TIER_LABELS: Record<Tier, string> = {
  silver: "Silver",
  gold: "Gold",
  premium: "Premium",
};

export function getOccasionForCategory(category: Category): OccasionTheme {
  return OCCASION_MAP[CATEGORY_TO_OCCASION[category]];
}

export function getPackagesByCategory(category: Category): Package[] {
  return PACKAGES.filter((pkg) => pkg.category === category);
}

export function getPopularPackages(): Package[] {
  return PACKAGES.filter((pkg) => pkg.popular);
}

export function getStartingPrice(category: Category): number {
  const prices = getPackagesByCategory(category).map((pkg) => pkg.price);
  return Math.min(...prices);
}

export function formatINR(amount: number): string {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}

export function formatDelivery(delivery: string | null): string {
  return delivery ?? "Confirmed on order";
}

export function formatRevisions(revisions: number | null): string {
  if (revisions === null) return "Confirmed on order";
  return revisions === 1 ? "1 revision" : `${revisions} revisions`;
}

export interface OccasionCardMeta {
  readonly category: Category;
  readonly label: string;
  readonly gujarati: string;
  readonly summary: string;
  readonly startingPrice: number;
  readonly theme: OccasionTheme;
}

export const OCCASION_CARDS: readonly OccasionCardMeta[] = [
  {
    category: "birthday",
    label: "Birthday",
    gujarati: "જન્મદિવસ",
    summary: "Countdowns, photo walls, wishes, music and surprise reveals.",
    startingPrice: getStartingPrice("birthday"),
    theme: getOccasionForCategory("birthday"),
  },
  {
    category: "wedding",
    label: "Wedding",
    gujarati: "લગ્ન",
    summary: "Invitations, events, Google Maps, couple story and QR sharing.",
    startingPrice: getStartingPrice("wedding"),
    theme: getOccasionForCategory("wedding"),
  },
  {
    category: "anniversary",
    label: "Anniversary",
    gujarati: "વર્ષગાંઠ",
    summary: "Duration counters, timelines, favourite photos and notes.",
    startingPrice: getStartingPrice("anniversary"),
    theme: getOccasionForCategory("anniversary"),
  },
  {
    category: "love-story",
    label: "Love story",
    gujarati: "પ્રેમ કથા",
    summary: "Story chapters, important dates, love letters and music.",
    startingPrice: getStartingPrice("love-story"),
    theme: getOccasionForCategory("love-story"),
  },
  {
    category: "surprise",
    label: "Surprise",
    gujarati: "સરપ્રાઇઝ",
    summary: "Tap-to-reveal notes, gift opening moments and memory galleries.",
    startingPrice: getStartingPrice("surprise"),
    theme: getOccasionForCategory("surprise"),
  },
] as const;

export interface DemoItem {
  readonly id: string;
  readonly category: Category;
  readonly title: string;
  readonly sampleHeading: string;
  readonly sampleSubline: string;
  readonly highlights: readonly string[];
  readonly theme: OccasionTheme;
}

export const DEMO_ITEMS: readonly DemoItem[] = [
  {
    id: "birthday-sample",
    category: "birthday",
    title: "Birthday Celebration",
    sampleHeading: "Happy Birthday, Aarav",
    sampleSubline: "Sample preview · Countdown, wishes & photo wall",
    highlights: ["Birthday countdown", "15 photos gallery", "Surprise reveal"],
    theme: getOccasionForCategory("birthday"),
  },
  {
    id: "wedding-sample",
    category: "wedding",
    title: "Wedding Invitation",
    sampleHeading: "Diya & Kabir",
    sampleSubline: "Sample preview · Events, map & couple story",
    highlights: ["Multiple functions", "Venue & Maps", "QR invitation"],
    theme: getOccasionForCategory("wedding"),
  },
  {
    id: "anniversary-sample",
    category: "anniversary",
    title: "Anniversary Keepsake",
    sampleHeading: "Happy Anniversary",
    sampleSubline: "Sample preview · Duration counter & timeline",
    highlights: ["Relationship timer", "Memory timeline", "Background music"],
    theme: getOccasionForCategory("anniversary"),
  },
  {
    id: "love-story-sample",
    category: "love-story",
    title: "Our Love Story",
    sampleHeading: "Meera & Rohan",
    sampleSubline: "Sample preview · Letters, dates & journey",
    highlights: ["Story chapters", "Love letters", "Video memories"],
    theme: getOccasionForCategory("love-story"),
  },
  {
    id: "surprise-sample",
    category: "surprise",
    title: "Surprise Reveal",
    sampleHeading: "A Gift for You",
    sampleSubline: "Sample preview · Interactive gift opening",
    highlights: ["Gift box reveal", "Hidden message", "Custom theme"],
    theme: getOccasionForCategory("surprise"),
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Choose your occasion and package.",
  },
  {
    number: "02",
    title: "Send us your photos and story.",
  },
  {
    number: "03",
    title: "Check the preview and ask for changes as per your package.",
  },
  {
    number: "04",
    title: "Share your link.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How long does it take?",
    answer:
      "It depends on the package; each package card shows its delivery days.",
  },
  {
    question: "How do I pay?",
    answer: "By UPI after we confirm your order on WhatsApp.",
  },
  {
    question: "How long is it online?",
    answer: "Hosting for 1 year is included.",
  },
  {
    question: "Can I ask for changes?",
    answer:
      "Yes, revision rounds are listed on your package or confirmed on order.",
  },
  {
    question: "Will it work on phones?",
    answer: "Yes.",
  },
  {
    question: "Is my website private?",
    answer:
      "It is hidden from search engines. Anyone with the link can open it unless a passcode is set.",
  },
] as const;
