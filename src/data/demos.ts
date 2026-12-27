import type { OccasionTheme } from "@/data/brand";
import { getOccasionForCategory } from "@/data/catalog";
import type { Category } from "@/data/packages";
import type { SiteBlock, SiteMediaItem } from "@/lib/blocks/types";

export interface FullDemoSite {
  readonly id: string;
  readonly category: Category;
  readonly title: string;
  readonly sampleNote: string;
  readonly summary: string;
  readonly theme: OccasionTheme;
  readonly includedBlocksLabel: readonly string[];
  readonly mediaById: Readonly<Record<string, SiteMediaItem>>;
  readonly blocks: readonly SiteBlock[];
}

export const FULL_DEMOS: readonly FullDemoSite[] = [
  {
    id: "birthday-sample",
    category: "birthday",
    title: "Birthday Celebration",
    sampleNote: "Sample demo — Aarav is a fictional name.",
    summary:
      "Warm Kesari birthday experience with a live IST countdown, heartfelt note, photo gallery and surprise reveal.",
    theme: getOccasionForCategory("birthday"),
    includedBlocksLabel: [
      "Hero",
      "Countdown (IST)",
      "Message",
      "Gallery",
      "Surprise reveal",
      "QR code",
      "Share",
    ],
    mediaById: {
      "b-1": {
        id: "b-1",
        kind: "image",
        url: "/images/birthday-hero.jpg",
        caption: "Birthday celebration cake & marigold petals",
        order: 1,
      },
      "b-2": {
        id: "b-2",
        kind: "image",
        url: "/demos/birthday-2.svg",
        caption: "Golden arch memory card",
        order: 2,
      },
      "b-3": {
        id: "b-3",
        kind: "image",
        url: "/demos/birthday-3.svg",
        caption: "Festive petal keepsake",
        order: 3,
      },
    },
    blocks: [
      {
        type: "hero",
        enabled: true,
        order: 1,
        data: {
          heading: "Happy Birthday, Aarav",
          subheading:
            "A bright little corner of the internet made to celebrate your favourite memories and warm wishes.",
          photoId: "b-1",
        },
      },
      {
        type: "countdown",
        enabled: true,
        order: 2,
        data: {
          target: "2027-08-18T00:00:00+05:30",
        },
      },
      {
        type: "message",
        enabled: true,
        order: 3,
        data: {
          title: "To another brilliant year",
          body: "From late-night chai runs to spontaneous weekend drives, thank you for filling every room with laughter.\n\nHere’s to bigger adventures, calm mornings, and cake before dinner.",
        },
      },
      {
        type: "gallery",
        enabled: true,
        order: 4,
        data: {
          mediaIds: ["b-1", "b-2", "b-3"],
        },
      },
      {
        type: "surprise",
        enabled: true,
        order: 5,
        data: {
          buttonLabel: "Open birthday surprise",
          reveal:
            "Dinner is booked for 8:00 pm IST — dress bright, bring your appetite, and leave the rest to us!",
        },
      },
      {
        type: "qr",
        enabled: true,
        order: 6,
        data: {
          label: "Scan to open this birthday page",
        },
      },
      {
        type: "share",
        enabled: true,
        order: 7,
        data: {
          text: "Check out this sample birthday website built with RANGAT Digital:",
        },
      },
    ],
  },
  {
    id: "wedding-sample",
    category: "wedding",
    title: "Wedding Invitation",
    sampleNote: "Sample demo — Diya & Kabir are fictional names.",
    summary:
      "Sindoor wedding invitation with couple cards, IST countdown, story chapters, multi-event schedule, map and scannable QR.",
    theme: getOccasionForCategory("wedding"),
    includedBlocksLabel: [
      "Hero",
      "Couple",
      "Countdown (IST)",
      "Story",
      "Events",
      "Map",
      "Gallery",
      "QR code",
      "Share",
    ],
    mediaById: {
      "w-1": {
        id: "w-1",
        kind: "image",
        url: "/images/wedding-hero.jpg",
        caption: "Royal Indian wedding floral mandap arch",
        order: 1,
      },
      "w-2": {
        id: "w-2",
        kind: "image",
        url: "/demos/wedding-2.svg",
        caption: "Celebration arch artwork",
        order: 2,
      },
      "w-3": {
        id: "w-3",
        kind: "image",
        url: "/demos/wedding-3.svg",
        caption: "Evening celebration motif",
        order: 3,
      },
    },
    blocks: [
      {
        type: "hero",
        enabled: true,
        order: 1,
        data: {
          heading: "Diya & Kabir",
          subheading:
            "Together with their families, warmly invite you to celebrate their wedding weekend.",
          photoId: "w-1",
        },
      },
      {
        type: "couple",
        enabled: true,
        order: 2,
        data: {
          a: "Diya",
          b: "Kabir",
          aboutA: "Architect, filter-coffee loyalist, and weekend painter.",
          aboutB: "Product designer, playlist curator, and avid hiker.",
        },
      },
      {
        type: "countdown",
        enabled: true,
        order: 3,
        data: {
          target: "2027-11-24T19:00:00+05:30",
        },
      },
      {
        type: "story",
        enabled: true,
        order: 4,
        data: {
          chapters: [
            {
              title: "How we met",
              body: "A rainy afternoon book talk turned into a two-hour conversation about favourite cities, street food, and terribly punny jokes.",
              photoId: "w-2",
            },
            {
              title: "The next chapter",
              body: "After countless train journeys and family dinners, we’re ready to celebrate with everyone who shaped our story.",
              photoId: "w-3",
            },
          ],
        },
      },
      {
        type: "events",
        enabled: true,
        order: 5,
        data: {
          items: [
            {
              name: "Sangeet & Garba Night",
              start: "2027-11-23T19:30:00+05:30",
              venue: "Sample Courtyard Pavilion",
              address: "Example venue address, Ahmedabad, Gujarat",
              mapUrl: "https://maps.google.com/?q=Ahmedabad,Gujarat",
            },
            {
              name: "Wedding Ceremony",
              start: "2027-11-24T18:30:00+05:30",
              venue: "Sample Heritage Garden",
              address: "Example venue address, Ahmedabad, Gujarat",
              mapUrl: "https://maps.google.com/?q=Ahmedabad,Gujarat",
            },
          ],
        },
      },
      {
        type: "map",
        enabled: true,
        order: 6,
        data: {
          venue: "Sample Heritage Garden",
          address: "Example venue location — real orders link to your exact Google Maps pin.",
          mapUrl: "https://maps.google.com/?q=Ahmedabad,Gujarat",
        },
      },
      {
        type: "gallery",
        enabled: true,
        order: 7,
        data: {
          mediaIds: ["w-1", "w-2", "w-3"],
        },
      },
      {
        type: "qr",
        enabled: true,
        order: 8,
        data: {
          label: "Invite QR code (print or share)",
        },
      },
      {
        type: "share",
        enabled: true,
        order: 9,
        data: {
          text: "Explore this sample wedding invitation website by RANGAT Digital:",
        },
      },
    ],
  },
  {
    id: "anniversary-sample",
    category: "anniversary",
    title: "Anniversary Keepsake",
    sampleNote: "Sample demo — Ananya & Dev are fictional names.",
    summary:
      "Jamuni anniversary keepsake with live duration counter, scroll-revealed timeline, personal note and surprise reveal.",
    theme: getOccasionForCategory("anniversary"),
    includedBlocksLabel: [
      "Hero",
      "Couple",
      "Duration counter",
      "Timeline",
      "Message",
      "Gallery",
      "Surprise reveal",
      "Share",
    ],
    mediaById: {
      "a-1": {
        id: "a-1",
        kind: "image",
        url: "/images/anniversary-hero.jpg",
        caption: "Candlelit twilight anniversary dinner",
        order: 1,
      },
      "a-2": {
        id: "a-2",
        kind: "image",
        url: "/demos/anniversary-2.svg",
        caption: "Jamuni arch artwork",
        order: 2,
      },
      "a-3": {
        id: "a-3",
        kind: "image",
        url: "/demos/anniversary-3.svg",
        caption: "Evening keepsake tile",
        order: 3,
      },
    },
    blocks: [
      {
        type: "hero",
        enabled: true,
        order: 1,
        data: {
          heading: "Happy Anniversary, Ananya & Dev",
          subheading:
            "Every season, every quiet morning, every milestone — kept together in one place.",
          photoId: "a-1",
        },
      },
      {
        type: "couple",
        enabled: true,
        order: 2,
        data: {
          a: "Ananya",
          b: "Dev",
        },
      },
      {
        type: "counter",
        enabled: true,
        order: 3,
        data: {
          since: "2021-12-12T00:00:00+05:30",
        },
      },
      {
        type: "timeline",
        enabled: true,
        order: 4,
        data: {
          items: [
            {
              date: "2021-12-12T00:00:00+05:30",
              title: "The wedding day",
              body: "Marigolds, music, and dancing long past midnight.",
            },
            {
              date: "2023-04-04T00:00:00+05:30",
              title: "First home keys",
              body: "Eating takeout on the living room floor before the sofa arrived.",
            },
            {
              date: "2025-12-12T00:00:00+05:30",
              title: "Four years of laughter",
              body: "Still trading the best playlists and planning the next trip.",
            },
          ],
        },
      },
      {
        type: "message",
        enabled: true,
        order: 5,
        data: {
          title: "Still my favourite person",
          body: "Thank you for making ordinary weekdays feel warm and worth remembering. Here’s to every year still ahead of us.",
        },
      },
      {
        type: "gallery",
        enabled: true,
        order: 6,
        data: {
          mediaIds: ["a-1", "a-2", "a-3"],
        },
      },
      {
        type: "surprise",
        enabled: true,
        order: 7,
        data: {
          buttonLabel: "Reveal anniversary plan",
          reveal:
            "Weekend getaway bags can be packed on Friday — sunrise hills and slow mornings ahead!",
        },
      },
      {
        type: "share",
        enabled: true,
        order: 8,
        data: {
          text: "See this sample anniversary keepsake website from RANGAT Digital:",
        },
      },
    ],
  },
  {
    id: "love-story-sample",
    category: "love-story",
    title: "Our Love Story",
    sampleNote: "Sample demo — Meera & Rohan are fictional names.",
    summary:
      "Gulabi love story website with duration counter, alternating story chapters, timeline and interactive letters.",
    theme: getOccasionForCategory("love-story"),
    includedBlocksLabel: [
      "Hero",
      "Couple",
      "Duration counter",
      "Story",
      "Timeline",
      "Letters",
      "Gallery",
      "Share",
    ],
    mediaById: {
      "l-1": {
        id: "l-1",
        kind: "image",
        url: "/images/love-story-hero.jpg",
        caption: "Blush roses and wax-sealed letter at golden hour",
        order: 1,
      },
      "l-2": {
        id: "l-2",
        kind: "image",
        url: "/demos/love-story-2.svg",
        caption: "Soft Gulabi arch card",
        order: 2,
      },
      "l-3": {
        id: "l-3",
        kind: "image",
        url: "/demos/love-story-3.svg",
        caption: "Geometric keepsake card",
        order: 3,
      },
    },
    blocks: [
      {
        type: "hero",
        enabled: true,
        order: 1,
        data: {
          heading: "Meera & Rohan",
          subheading:
            "Little notes, favourite dates, and the story of how two strangers became home.",
          photoId: "l-1",
        },
      },
      {
        type: "counter",
        enabled: true,
        order: 2,
        data: {
          since: "2022-07-19T00:00:00+05:30",
        },
      },
      {
        type: "story",
        enabled: true,
        order: 3,
        data: {
          chapters: [
            {
              title: "First coffee in the rain",
              body: "We both reached for the last window table, laughed about it, and ended up staying until closing time.",
              photoId: "l-2",
            },
            {
              title: "Learning each other’s cities",
              body: "Long voice notes, shared songs, and turning every ordinary weekend into a small celebration.",
              photoId: "l-3",
            },
          ],
        },
      },
      {
        type: "letters",
        enabled: true,
        order: 4,
        data: {
          items: [
            {
              title: "Open when you miss me",
              body: "Look up at the evening sky, put on our rainy-day playlist, and remember how soon we’ll be sharing chai again.",
            },
            {
              title: "Open when you need a smile",
              body: "Remember when we got lost looking for that bakery and somehow found the best ice cream in town instead?",
            },
            {
              title: "Open on our next anniversary",
              body: "Thank you for choosing kindness, patience, and laughter with me every single day.",
            },
          ],
        },
      },
      {
        type: "timeline",
        enabled: true,
        order: 5,
        data: {
          items: [
            {
              date: "2022-07-19T00:00:00+05:30",
              title: "First conversation",
            },
            {
              date: "2023-02-14T00:00:00+05:30",
              title: "First road trip",
              body: "Two flat tyres, one unforgettable sunset.",
            },
          ],
        },
      },
      {
        type: "gallery",
        enabled: true,
        order: 6,
        data: {
          mediaIds: ["l-1", "l-2", "l-3"],
        },
      },
      {
        type: "share",
        enabled: true,
        order: 7,
        data: {
          text: "Take a look at this sample love story website by RANGAT Digital:",
        },
      },
    ],
  },
  {
    id: "surprise-sample",
    category: "surprise",
    title: "Surprise Reveal",
    sampleNote: "Sample demo — Ishaan is a fictional name.",
    summary:
      "Morpinchh surprise website featuring an interactive spring-lid gift box with sequential reveals and secret message.",
    theme: getOccasionForCategory("surprise"),
    includedBlocksLabel: [
      "Hero",
      "Message",
      "Gift box opening",
      "Surprise reveal",
      "Gallery",
      "QR code",
      "Share",
    ],
    mediaById: {
      "s-1": {
        id: "s-1",
        kind: "image",
        url: "/images/surprise-hero.jpg",
        caption: "Peacock teal velvet surprise gift box",
        order: 1,
      },
      "s-2": {
        id: "s-2",
        kind: "image",
        url: "/demos/surprise-2.svg",
        caption: "Teal arch illustration",
        order: 2,
      },
      "s-3": {
        id: "s-3",
        kind: "image",
        url: "/demos/surprise-3.svg",
        caption: "Wrapped keepsake card",
        order: 3,
      },
    },
    blocks: [
      {
        type: "hero",
        enabled: true,
        order: 1,
        data: {
          heading: "A Surprise for Ishaan",
          subheading:
            "Scroll slowly and tap the gift box below when you’re ready to unwrap what’s waiting.",
          photoId: "s-1",
        },
      },
      {
        type: "message",
        enabled: true,
        order: 2,
        data: {
          title: "Before you open it",
          body: "We wanted to give you something you could revisit anytime — not just for a day, but for an entire year.",
        },
      },
      {
        type: "gift",
        enabled: true,
        order: 3,
        data: {
          reveals: [
            "Clue 1: You’ve been talking about this place all year.",
            "Clue 2: Pack comfortable walking shoes and a jacket.",
            "Final reveal: Two concert tickets for this Saturday night!",
          ],
        },
      },
      {
        type: "surprise",
        enabled: true,
        order: 4,
        data: {
          buttonLabel: "Tap for one more note",
          reveal: "We saved the front-row snacks too. See you at 6:30 pm IST!",
        },
      },
      {
        type: "gallery",
        enabled: true,
        order: 5,
        data: {
          mediaIds: ["s-1", "s-2", "s-3"],
        },
      },
      {
        type: "qr",
        enabled: true,
        order: 6,
        data: {
          label: "Hide this QR in a greeting card",
        },
      },
      {
        type: "share",
        enabled: true,
        order: 7,
        data: {
          text: "Open this sample surprise website built with RANGAT Digital:",
        },
      },
    ],
  },
];

export function getFullDemoById(id: string): FullDemoSite | undefined {
  return FULL_DEMOS.find((demo) => demo.id === id);
}
