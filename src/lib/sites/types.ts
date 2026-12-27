import { z } from "zod";
import { OCCASIONS, type OccasionTheme } from "@/data/brand";
import type { Category, Tier } from "@/data/packages";
import type { SiteBlock, SiteMediaItem } from "@/lib/blocks/types";

export const SITE_STATUSES = ["draft", "published", "expired"] as const;
export type SiteStatus = (typeof SITE_STATUSES)[number];

export const SITE_STATUS_LABELS: Record<SiteStatus, string> = {
  draft: "Draft",
  published: "Published",
  expired: "Expired",
};

export interface SitePerson {
  name: string;
  role: string;
}

export interface SiteThemeConfig {
  color: string;
}

export interface SiteRecord {
  id: string;
  slug: string;
  orderId: string;
  category: Category;
  tier: Tier;
  templateId: string;
  status: SiteStatus;
  theme: SiteThemeConfig;
  title: string;
  people: SitePerson[];
  eventDate: string;
  hasPasscode: boolean;
  blocks: SiteBlock[];
  musicPath?: string;
  publishedAt: string | null;
  expiresAt: string;
  updatedAt: string | null;
}

export interface PublicSiteRecord extends SiteRecord {
  isExpired: boolean;
  passcodeHash?: string;
  media: SiteMediaItem[];
  mediaById: Record<string, SiteMediaItem>;
}

export const UPLOAD_LIMITS = {
  image: {
    maxBytes: 8 * 1024 * 1024,
    label: "8 MB",
    allowedTypes: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ] as const,
  },
  video: {
    maxBytes: 100 * 1024 * 1024,
    label: "100 MB",
    allowedTypes: [
      "video/mp4",
      "video/webm",
      "video/quicktime",
    ] as const,
  },
  audio: {
    maxBytes: 10 * 1024 * 1024,
    label: "10 MB",
    allowedTypes: [
      "audio/mpeg",
      "audio/mp4",
      "audio/wav",
      "audio/ogg",
      "audio/webm",
    ] as const,
  },
} as const;

export type MediaKind = keyof typeof UPLOAD_LIMITS;

export const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(4, "Slug must be at least 4 characters.")
  .max(64, "Slug must be 64 characters or fewer.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and single hyphens only.",
  );

export const hexColorSchema = z
  .string()
  .trim()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a valid 6-digit hex colour.");

export const uploadRequestSchema = z.object({
  filename: z.string().trim().min(1).max(160),
  contentType: z.string().trim().min(3).max(120),
  size: z.number().int().positive(),
  kind: z.enum(["image", "video", "audio"]),
});

export const passcodeSchema = z
  .string()
  .trim()
  .min(4, "Passcode must be at least 4 characters.")
  .max(64, "Passcode must be 64 characters or fewer.");

export const unlockSchema = z.object({
  passcode: z.string().min(1).max(64),
});

export function isSiteStatus(value: string | undefined): value is SiteStatus {
  return (
    value !== undefined && (SITE_STATUSES as readonly string[]).includes(value)
  );
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function mixWithWhite(hex: string, ratio: number): string {
  const clean = hex.replace("#", "");
  const r = Math.round(
    Number.parseInt(clean.slice(0, 2), 16) * (1 - ratio) + 255 * ratio,
  );
  const g = Math.round(
    Number.parseInt(clean.slice(2, 4), 16) * (1 - ratio) + 255 * ratio,
  );
  const b = Math.round(
    Number.parseInt(clean.slice(4, 6), 16) * (1 - ratio) + 255 * ratio,
  );
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function darkenHex(hex: string, ratio: number): string {
  const clean = hex.replace("#", "");
  const r = Math.round(Number.parseInt(clean.slice(0, 2), 16) * (1 - ratio));
  const g = Math.round(Number.parseInt(clean.slice(2, 4), 16) * (1 - ratio));
  const b = Math.round(Number.parseInt(clean.slice(4, 6), 16) * (1 - ratio));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * Resolves a stored hex theme colour into a full OccasionTheme with AA contrast.
 */
export function resolveSiteTheme(colorHex: string): OccasionTheme {
  const normalized = colorHex.trim().toUpperCase();
  const known = OCCASIONS.find((item) => item.hex.toUpperCase() === normalized);
  if (known) return known;

  const validHex = /^#[0-9A-F]{6}$/.test(normalized) ? normalized : "#F2920C";
  const lum = relativeLuminance(validHex);
  const whiteContrast = 1.05 / (lum + 0.05);
  const onHex = whiteContrast >= 4.5 ? "#FFFFFF" : "#191338";

  return {
    id: "birthday",
    label: "Custom",
    colourName: "Custom",
    hex: validHex,
    onHex,
    softHex: mixWithWhite(validHex, 0.88),
    deepHex: darkenHex(validHex, 0.25),
    heroGlow: `linear-gradient(145deg, #FFFDFB 0%, ${mixWithWhite(validHex, 0.9)} 55%, ${mixWithWhite(validHex, 0.78)} 100%)`,
    buttonGradient: `linear-gradient(95deg, ${validHex} 0%, ${darkenHex(validHex, 0.2)} 100%)`,
  };
}
