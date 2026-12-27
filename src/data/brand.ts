export type OccasionId =
  | "birthday"
  | "wedding"
  | "anniversary"
  | "love"
  | "surprise";

export interface OccasionTheme {
  readonly id: OccasionId;
  readonly label: string;
  readonly colourName: string;
  readonly hex: string;
  readonly onHex: string;
  readonly softHex: string;
  readonly deepHex: string;
  readonly heroGlow: string;
  readonly buttonGradient: string;
}

export const BRAND = {
  name: "RANGAT Digital",
  wordmark: "RANGAT",
  wordmarkSub: "Digital",
  tagline: "Every Moment Deserves Its Own Colour.",
  taglineGu: "દરેક પળને આપો સુંદર રંગત.",
  offer: "Your moment, made into a website.",
} as const;

export const BASE_COLOURS = {
  ink: { name: "Wine Ink", hex: "#2A0B16", role: "Primary headings & text" },
  pearl: { name: "Warm Ivory", hex: "#FBF7F2", role: "Default stationery canvas" },
  white: { name: "White", hex: "#FFFFFF", role: "Cards & frosted surfaces" },
  mist: { name: "Champagne Border", hex: "#EADCC6", role: "Hairline borders & dividers" },
  gold: { name: "Antique Gold", hex: "#C9A46A", role: "Luxury accents & Premium tier" },
} as const;

export const OCCASIONS: readonly OccasionTheme[] = [
  {
    id: "birthday",
    label: "Birthday",
    colourName: "Kesari",
    hex: "#C46E08",
    onHex: "#FFFFFF",
    softHex: "#FFF5E6",
    deepHex: "#9A5200",
    heroGlow: "linear-gradient(145deg, #FFFBF5 0%, #FFF2DF 55%, #FBE4C1 100%)",
    buttonGradient: "linear-gradient(95deg, #E28B17 0%, #C46E08 55%, #9A5200 100%)",
  },
  {
    id: "wedding",
    label: "Wedding",
    colourName: "Sindoor",
    hex: "#7A0F2E",
    onHex: "#FFFFFF",
    softHex: "#FDF0F3",
    deepHex: "#5C0A24",
    heroGlow: "linear-gradient(145deg, #FFFDFB 0%, #FBF3EE 45%, #F8E8EC 100%)",
    buttonGradient: "linear-gradient(95deg, #D93B67 0%, #9E143B 52%, #7A0F2E 100%)",
  },
  {
    id: "anniversary",
    label: "Anniversary",
    colourName: "Jamuni",
    hex: "#5D1D60",
    onHex: "#FFFFFF",
    softHex: "#F7EFF8",
    deepHex: "#441247",
    heroGlow: "linear-gradient(145deg, #FFFDFB 0%, #F8F1F8 52%, #EFE0F1 100%)",
    buttonGradient: "linear-gradient(95deg, #913696 0%, #6E2171 52%, #441247 100%)",
  },
  {
    id: "love",
    label: "Love story",
    colourName: "Gulabi",
    hex: "#C42A5E",
    onHex: "#FFFFFF",
    softHex: "#FFF1F5",
    deepHex: "#9E1B48",
    heroGlow: "linear-gradient(145deg, #FFFDFB 0%, #FFF2F5 50%, #FDE2EA 100%)",
    buttonGradient: "linear-gradient(95deg, #EB507B 0%, #C42A5E 55%, #9E1B48 100%)",
  },
  {
    id: "surprise",
    label: "Surprise",
    colourName: "Morpinchh",
    hex: "#006A70",
    onHex: "#FFFFFF",
    softHex: "#ECF7F7",
    deepHex: "#004E52",
    heroGlow: "linear-gradient(145deg, #FFFDFB 0%, #EFF7F7 52%, #DAECEC 100%)",
    buttonGradient: "linear-gradient(95deg, #0E969E 0%, #006A70 55%, #004E52 100%)",
  },
] as const;

export const OCCASION_MAP: Record<OccasionId, OccasionTheme> = {
  birthday: OCCASIONS[0],
  wedding: OCCASIONS[1],
  anniversary: OCCASIONS[2],
  love: OCCASIONS[3],
  surprise: OCCASIONS[4],
};

export const DEFAULT_OCCASION: OccasionId = "wedding";
