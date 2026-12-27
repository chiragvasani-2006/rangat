import "server-only";
import { CATEGORIES, OCCASION_CARDS } from "@/data/catalog";
import type { Category } from "@/data/packages";
import { CATEGORY_IMAGES, CELEBRATION_BANNER_IMAGE } from "@/data/showcase";

export interface CategoryShowcaseOverride {
  title?: string;
  summary?: string;
  imageUrl?: string;
  storagePath?: string;
}

export interface ShowcaseConfig {
  bannerImageUrl?: string;
  bannerStoragePath?: string;
  categories: Partial<Record<Category, CategoryShowcaseOverride>>;
}

export interface ResolvedShowcaseData {
  bannerImage: string;
  categoryImages: Record<Category, string>;
  categoryOverrides: Partial<
    Record<Category, { title?: string; summary?: string; imageUrl?: string }>
  >;
  raw: ShowcaseConfig;
}

export function getDefaultShowcaseData(): ResolvedShowcaseData {
  return {
    bannerImage: CELEBRATION_BANNER_IMAGE,
    categoryImages: { ...CATEGORY_IMAGES },
    categoryOverrides: {},
    raw: { categories: {} },
  };
}

/**
 * Loads admin-managed template & image overrides from Firestore config/showcase.
 * Falls back silently to local defaults in public/images/ when not configured.
 */
export async function getShowcaseConfig(): Promise<ResolvedShowcaseData> {
  const defaults = getDefaultShowcaseData();

  try {
    const { db, bucket } = await import("@/lib/firebase/admin");
    const snap = await db.collection("config").doc("showcase").get();
    if (!snap.exists) return defaults;

    const data = snap.data() ?? {};
    const raw: ShowcaseConfig = {
      bannerImageUrl:
        typeof data.bannerImageUrl === "string"
          ? data.bannerImageUrl
          : undefined,
      bannerStoragePath:
        typeof data.bannerStoragePath === "string"
          ? data.bannerStoragePath
          : undefined,
      categories: {},
    };

    const expiresMs = Date.now() + 60 * 60 * 1000;
    const categoryImages: Record<Category, string> = { ...CATEGORY_IMAGES };
    const categoryOverrides: ResolvedShowcaseData["categoryOverrides"] = {};

    let bannerImage = CELEBRATION_BANNER_IMAGE;
    if (raw.bannerStoragePath) {
      try {
        const [signedUrl] = await bucket()
          .file(raw.bannerStoragePath)
          .getSignedUrl({ version: "v4", action: "read", expires: expiresMs });
        bannerImage = signedUrl;
      } catch {
        bannerImage = raw.bannerImageUrl || CELEBRATION_BANNER_IMAGE;
      }
    } else if (raw.bannerImageUrl) {
      bannerImage = raw.bannerImageUrl;
    }

    const rawCategories =
      data.categories && typeof data.categories === "object"
        ? (data.categories as Record<string, unknown>)
        : {};

    await Promise.all(
      CATEGORIES.map(async (cat) => {
        const entry = rawCategories[cat];
        if (!entry || typeof entry !== "object") return;
        const obj = entry as Record<string, unknown>;

        const title =
          typeof obj.title === "string" && obj.title.trim()
            ? obj.title.trim()
            : undefined;
        const summary =
          typeof obj.summary === "string" && obj.summary.trim()
            ? obj.summary.trim()
            : undefined;
        const imageUrl =
          typeof obj.imageUrl === "string" && obj.imageUrl.trim()
            ? obj.imageUrl.trim()
            : undefined;
        const storagePath =
          typeof obj.storagePath === "string" && obj.storagePath.trim()
            ? obj.storagePath.trim()
            : undefined;

        raw.categories[cat] = { title, summary, imageUrl, storagePath };

        let resolvedImg = imageUrl || CATEGORY_IMAGES[cat];
        if (storagePath) {
          try {
            const [signedUrl] = await bucket()
              .file(storagePath)
              .getSignedUrl({
                version: "v4",
                action: "read",
                expires: expiresMs,
              });
            resolvedImg = signedUrl;
          } catch {
            resolvedImg = imageUrl || CATEGORY_IMAGES[cat];
          }
        }

        categoryImages[cat] = resolvedImg;
        categoryOverrides[cat] = {
          title,
          summary,
          imageUrl: resolvedImg,
        };
      }),
    );

    return { bannerImage, categoryImages, categoryOverrides, raw };
  } catch {
    return defaults;
  }
}

export function getDefaultCategoryText(category: Category): {
  title: string;
  summary: string;
} {
  const found = OCCASION_CARDS.find((item) => item.category === category);
  return {
    title: found ? `${found.label} Websites` : category,
    summary: found?.summary ?? "",
  };
}
