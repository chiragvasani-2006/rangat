import "server-only";
import { CATEGORIES } from "@/data/catalog";
import type { Category, Tier } from "@/data/packages";
import type { SiteBlock, SiteMediaItem } from "@/lib/blocks/types";
import { requireAdminSession } from "@/lib/firebase/session";
import { parseIstDate } from "@/lib/utils/ist";
import {
  isSiteStatus,
  type PublicSiteRecord,
  type SitePerson,
  type SiteRecord,
} from "@/lib/sites/types";

function toIsoString(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === "string") return value;
  if (value instanceof Date) return value.toISOString();
  if (
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as { toDate: unknown }).toDate === "function"
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return null;
}

function asCategory(value: unknown): Category {
  if (typeof value === "string" && CATEGORIES.includes(value as Category)) {
    return value as Category;
  }
  return "birthday";
}

function asTier(value: unknown): Tier {
  if (value === "silver" || value === "gold" || value === "premium") {
    return value;
  }
  return "silver";
}

function asPeople(value: unknown): SitePerson[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is { name: string; role?: string } =>
        Boolean(item && typeof item === "object" && typeof (item as { name?: unknown }).name === "string"),
    )
    .map((item) => ({
      name: item.name,
      role: typeof item.role === "string" ? item.role : "Celebrant",
    }));
}

function asBlocks(value: unknown): SiteBlock[] {
  if (!Array.isArray(value)) return [];
  return value as SiteBlock[];
}

function mapSiteDoc(
  id: string,
  data: Record<string, unknown>,
): SiteRecord {
  const themeRaw =
    data.theme && typeof data.theme === "object"
      ? (data.theme as { color?: unknown })
      : {};
  const color = typeof themeRaw.color === "string" ? themeRaw.color : "#F2920C";

  return {
    id,
    slug: typeof data.slug === "string" ? data.slug : id,
    orderId: typeof data.orderId === "string" ? data.orderId : "",
    category: asCategory(data.category),
    tier: asTier(data.tier),
    templateId: typeof data.templateId === "string" ? data.templateId : "default",
    status: isSiteStatus(typeof data.status === "string" ? data.status : undefined)
      ? (data.status as SiteRecord["status"])
      : "draft",
    theme: { color },
    title: typeof data.title === "string" ? data.title : "Celebration",
    people: asPeople(data.people),
    eventDate: typeof data.eventDate === "string" ? data.eventDate : "",
    hasPasscode:
      typeof data.passcodeHash === "string" && data.passcodeHash.length > 0,
    blocks: asBlocks(data.blocks),
    musicPath: typeof data.musicPath === "string" ? data.musicPath : undefined,
    publishedAt: toIsoString(data.publishedAt),
    expiresAt: toIsoString(data.expiresAt) ?? "",
    updatedAt: toIsoString(data.updatedAt),
  };
}

async function resolveSignedMedia(
  siteId: string,
): Promise<{ media: SiteMediaItem[]; mediaById: Record<string, SiteMediaItem> }> {
  const { db, bucket } = await import("@/lib/firebase/admin");
  const snap = await db
    .collection("sites")
    .doc(siteId)
    .collection("media")
    .orderBy("order", "asc")
    .get();

  const media: SiteMediaItem[] = [];
  const mediaById: Record<string, SiteMediaItem> = {};
  const expiresMs = Date.now() + 60 * 60 * 1000; // 1 hour signed read URL

  await Promise.all(
    snap.docs.map(async (doc) => {
      const data = doc.data();
      const storagePath = typeof data.path === "string" ? data.path : "";
      const kind =
        data.kind === "video" || data.kind === "audio" ? data.kind : "image";
      if (!storagePath) return;

      let url = "";
      try {
        const [signedUrl] = await bucket()
          .file(storagePath)
          .getSignedUrl({
            version: "v4",
            action: "read",
            expires: expiresMs,
          });
        url = signedUrl;
      } catch {
        // Skip unreadable media gracefully without crashing the whole page.
        return;
      }

      const item: SiteMediaItem = {
        id: doc.id,
        kind,
        url,
        caption: typeof data.caption === "string" ? data.caption : undefined,
        width: typeof data.width === "number" ? data.width : undefined,
        height: typeof data.height === "number" ? data.height : undefined,
        order: typeof data.order === "number" ? data.order : 0,
      };
      media.push(item);
      mediaById[item.id] = item;
    }),
  );

  media.sort((a, b) => a.order - b.order);
  return { media, mediaById };
}

export async function listSites(): Promise<SiteRecord[]> {
  await requireAdminSession();
  const { db } = await import("@/lib/firebase/admin");
  const snap = await db
    .collection("sites")
    .orderBy("updatedAt", "desc")
    .limit(200)
    .get();

  return snap.docs.map((doc) => mapSiteDoc(doc.id, doc.data()));
}

export async function getAdminSiteWithMedia(
  siteId: string,
): Promise<PublicSiteRecord | null> {
  await requireAdminSession();
  if (!siteId || siteId.length > 128) return null;

  const { db } = await import("@/lib/firebase/admin");
  const snap = await db.collection("sites").doc(siteId).get();
  if (!snap.exists) return null;

  const data = snap.data();
  if (!data) return null;

  const base = mapSiteDoc(snap.id, data);
  const { media, mediaById } = await resolveSignedMedia(snap.id);

  return {
    ...base,
    isExpired: base.status === "expired",
    media,
    mediaById,
  };
}

export async function getPublicSiteBySlug(
  slug: string,
): Promise<PublicSiteRecord | null> {
  if (!slug || slug.length > 80) return null;

  const { db } = await import("@/lib/firebase/admin");
  const slugSnap = await db.collection("slugs").doc(slug.toLowerCase()).get();
  if (!slugSnap.exists) return null;

  const siteId = slugSnap.data()?.siteId;
  if (typeof siteId !== "string" || !siteId) return null;

  const siteSnap = await db.collection("sites").doc(siteId).get();
  if (!siteSnap.exists) return null;

  const data = siteSnap.data();
  if (!data) return null;

  const base = mapSiteDoc(siteSnap.id, data);
  const passcodeHash =
    typeof data.passcodeHash === "string" && data.passcodeHash.length > 0
      ? data.passcodeHash
      : undefined;
  const expiresDate = base.expiresAt ? parseIstDate(base.expiresAt) : null;
  const isExpired =
    base.status === "expired" ||
    (expiresDate !== null && expiresDate.getTime() < Date.now());

  const { media, mediaById } = await resolveSignedMedia(siteSnap.id);

  return {
    ...base,
    isExpired,
    passcodeHash,
    media,
    mediaById,
  };
}
