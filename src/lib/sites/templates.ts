import { getOccasionForCategory } from "@/data/catalog";
import type { Category, Tier } from "@/data/packages";
import type { SiteBlock, SiteBlockType } from "@/lib/blocks/types";

export function createStarterBlocks(params: {
  category: Category;
  tier: Tier;
  customerName: string;
  eventDate: string;
}): SiteBlock[] {
  const { category, tier, customerName, eventDate } = params;
  const occasion = getOccasionForCategory(category);
  const dateTarget = eventDate || "2027-01-01T00:00:00+05:30";
  const isGoldOrMore = tier === "gold" || tier === "premium";
  const isPremium = tier === "premium";

  const blocks: SiteBlock[] = [
    {
      type: "hero",
      enabled: true,
      order: 1,
      data: {
        heading: `${occasion.label} for ${customerName}`,
        subheading: "A personal celebration website crafted with RANGAT Digital.",
      },
    },
  ];

  let nextOrder = 2;
  const push = (block: Omit<SiteBlock, "order"> | SiteBlock) => {
    blocks.push({ ...block, order: nextOrder } as SiteBlock);
    nextOrder += 1;
  };

  if (category === "wedding" || category === "anniversary") {
    push({
      type: "couple",
      enabled: true,
      order: nextOrder,
      data: { a: "Partner 1", b: "Partner 2" },
    });
  }

  if (category === "birthday" || category === "wedding" || category === "anniversary") {
    push({
      type: "countdown",
      enabled: true,
      order: nextOrder,
      data: { target: dateTarget },
    });
  }

  if (category === "anniversary") {
    push({
      type: "counter",
      enabled: true,
      order: nextOrder,
      data: { since: dateTarget },
    });
  }

  push({
    type: "message",
    enabled: true,
    order: nextOrder,
    data: {
      title: "A special note",
      body: "Edit this message in the admin site editor.",
    },
  });

  if (category === "wedding") {
    push({
      type: "events",
      enabled: true,
      order: nextOrder,
      data: {
        items: [
          {
            name: "Main Ceremony",
            start: dateTarget,
            venue: "Venue name",
            mapUrl: "https://maps.google.com",
          },
        ],
      },
    });
  }

  push({
    type: "gallery",
    enabled: true,
    order: nextOrder,
    data: { mediaIds: [] },
  });

  if (category === "surprise") {
    push({
      type: "surprise",
      enabled: true,
      order: nextOrder,
      data: {
        buttonLabel: "Tap to reveal",
        reveal: "Write your surprise message here.",
      },
    });
  }

  if (isGoldOrMore && (category === "love-story" || category === "anniversary")) {
    push({
      type: "timeline",
      enabled: true,
      order: nextOrder,
      data: {
        items: [{ date: dateTarget, title: "Our milestone" }],
      },
    });
  }

  if (isPremium && category === "surprise") {
    push({
      type: "gift",
      enabled: true,
      order: nextOrder,
      data: {
        reveals: ["Add your first reveal note here."],
      },
    });
  }

  push({
    type: "share",
    enabled: true,
    order: nextOrder,
    data: {
      text: `Celebrate with us — open this ${occasion.label.toLowerCase()} website:`,
    },
  });

  return blocks;
}

export const BLOCK_TYPE_LABELS: Record<SiteBlockType, string> = {
  hero: "Hero",
  couple: "Couple",
  countdown: "Countdown (IST)",
  counter: "Duration counter",
  message: "Message",
  gallery: "Photo gallery",
  story: "Story chapters",
  timeline: "Timeline",
  events: "Events schedule",
  map: "Venue map link",
  video: "Video gallery",
  music: "Background music",
  surprise: "Surprise reveal",
  gift: "Gift box opening",
  letters: "Personal letters",
  qr: "QR code",
  share: "Share buttons",
};

export const ALL_BLOCK_TYPES: readonly SiteBlockType[] = [
  "hero",
  "couple",
  "countdown",
  "counter",
  "message",
  "gallery",
  "story",
  "timeline",
  "events",
  "map",
  "video",
  "music",
  "surprise",
  "gift",
  "letters",
  "qr",
  "share",
] as const;

export function createDefaultBlock(
  type: SiteBlockType,
  order: number,
  eventDate: string,
): SiteBlock {
  const iso = eventDate || "2027-01-01T00:00:00+05:30";
  switch (type) {
    case "hero":
      return { type, enabled: true, order, data: { heading: "Celebration title", subheading: "" } };
    case "couple":
      return { type, enabled: true, order, data: { a: "Name 1", b: "Name 2" } };
    case "countdown":
      return { type, enabled: true, order, data: { target: iso } };
    case "counter":
      return { type, enabled: true, order, data: { since: iso } };
    case "message":
      return { type, enabled: true, order, data: { title: "A note", body: "Write your message here." } };
    case "gallery":
      return { type, enabled: true, order, data: { mediaIds: [] } };
    case "story":
      return { type, enabled: true, order, data: { chapters: [{ title: "Chapter 1", body: "" }] } };
    case "timeline":
      return { type, enabled: true, order, data: { items: [{ date: iso, title: "Milestone" }] } };
    case "events":
      return { type, enabled: true, order, data: { items: [{ name: "Event", start: iso, venue: "Venue" }] } };
    case "map":
      return { type, enabled: true, order, data: { venue: "Venue", mapUrl: "https://maps.google.com" } };
    case "video":
      return { type, enabled: true, order, data: { mediaIds: [] } };
    case "music":
      return { type, enabled: true, order, data: { mediaId: "", title: "Celebration soundtrack" } };
    case "surprise":
      return { type, enabled: true, order, data: { buttonLabel: "Tap to reveal", reveal: "Surprise!" } };
    case "gift":
      return { type, enabled: true, order, data: { reveals: ["Reveal 1"] } };
    case "letters":
      return { type, enabled: true, order, data: { items: [{ title: "Open when...", body: "" }] } };
    case "qr":
      return { type, enabled: true, order, data: { label: "Scan to open" } };
    case "share":
      return { type, enabled: true, order, data: { text: "Open this celebration website:" } };
  }
}
