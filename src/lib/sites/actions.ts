"use server";

import { revalidatePath } from "next/cache";
import { FieldValue } from "firebase-admin/firestore";
import { getOccasionForCategory } from "@/data/catalog";
import type { Category, Tier } from "@/data/packages";
import type { SiteBlock } from "@/lib/blocks/types";
import { verifyAdminAction } from "@/lib/firebase/session";
import { generateRandomSlug, hashPasscode } from "@/lib/sites/crypto";
import { createStarterBlocks } from "@/lib/sites/templates";
import {
  hexColorSchema,
  passcodeSchema,
  SITE_STATUSES,
  slugSchema,
  UPLOAD_LIMITS,
  type MediaKind,
  type SiteStatus,
} from "@/lib/sites/types";
import { normalizeIstIso } from "@/lib/utils/ist";

export interface SiteActionResult {
  ok: boolean;
  error?: string;
  siteId?: string;
  slug?: string;
}

export async function createSiteFromOrder(
  orderId: string,
): Promise<SiteActionResult> {
  await verifyAdminAction();
  if (!orderId || orderId.length > 128) {
    return { ok: false, error: "Invalid order ID." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    const orderRef = db.collection("orders").doc(orderId);
    const result = await db.runTransaction(async (tx) => {
      const orderSnap = await tx.get(orderRef);
      if (!orderSnap.exists) {
        return { ok: false as const, error: "Order not found." };
      }

      const orderData = orderSnap.data() ?? {};
      if (typeof orderData.siteId === "string" && orderData.siteId) {
        return { ok: true as const, siteId: orderData.siteId };
      }

      const category = (
        typeof orderData.category === "string" ? orderData.category : "birthday"
      ) as Category;
      const tier = (
        typeof orderData.tier === "string" ? orderData.tier : "silver"
      ) as Tier;
      const customerName =
        typeof orderData.customerName === "string"
          ? orderData.customerName
          : "Celebration";
      const eventDate =
        typeof orderData.occasionDate === "string"
          ? orderData.occasionDate
          : "2027-01-01T00:00:00+05:30";

      const occasion = getOccasionForCategory(category);
      const slug = generateRandomSlug(category);
      const slugRef = db.collection("slugs").doc(slug);
      const existingSlug = await tx.get(slugRef);
      if (existingSlug.exists) {
        throw new Error("Slug collision, please retry.");
      }

      const siteRef = db.collection("sites").doc();
      const expiresDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
      const expiresAtIso = `${expiresDate.toISOString().slice(0, 10)}T23:59:59+05:30`;

      // Never store buyer phone or email in sites/{siteId} (docs/05_DATABASE.md).
      tx.set(siteRef, {
        slug,
        orderId,
        category,
        tier,
        templateId: `${category}-${tier}`,
        status: "draft",
        theme: { color: occasion.hex },
        title: `${occasion.label} — ${customerName}`,
        people: [{ name: customerName, role: "Celebrant" }],
        eventDate,
        blocks: createStarterBlocks({
          category,
          tier,
          customerName,
          eventDate,
        }),
        expiresAt: expiresAtIso,
        updatedAt: FieldValue.serverTimestamp(),
      });

      tx.set(slugRef, { siteId: siteRef.id });
      tx.update(orderRef, {
        siteId: siteRef.id,
        updatedAt: FieldValue.serverTimestamp(),
      });

      return { ok: true as const, siteId: siteRef.id, slug };
    });

    if (result.ok) {
      revalidatePath(`/admin/orders/${orderId}`);
      revalidatePath("/admin/sites");
    }
    return result;
  } catch (error) {
    console.error(
      "createSiteFromOrder failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not create site. Please try again." };
  }
}

export async function updateSiteMeta(
  siteId: string,
  input: {
    title: string;
    color: string;
    eventDate: string;
    expiresAt: string;
  },
): Promise<SiteActionResult> {
  await verifyAdminAction();
  const title = input.title.trim();
  if (title.length < 2 || title.length > 120) {
    return { ok: false, error: "Title must be between 2 and 120 characters." };
  }

  const colorParsed = hexColorSchema.safeParse(input.color);
  if (!colorParsed.success) {
    return { ok: false, error: colorParsed.error.issues[0]?.message };
  }

  const normalizedEventDate = input.eventDate.trim()
    ? normalizeIstIso(input.eventDate.trim())
    : "";
  const normalizedExpiresAt = input.expiresAt.trim()
    ? normalizeIstIso(
        /^\d{4}-\d{2}-\d{2}$/.test(input.expiresAt.trim())
          ? `${input.expiresAt.trim()}T23:59:59+05:30`
          : input.expiresAt.trim(),
      )
    : "";

  if (!normalizedExpiresAt) {
    return { ok: false, error: "Please set an expiry date." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db.collection("sites").doc(siteId).update({
      title,
      theme: { color: colorParsed.data.toUpperCase() },
      eventDate: normalizedEventDate,
      expiresAt: normalizedExpiresAt,
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath(`/admin/sites/${siteId}`);
    revalidatePath(`/admin/sites/${siteId}/preview`);
    revalidatePath("/admin/sites");
    return { ok: true };
  } catch (error) {
    console.error(
      "updateSiteMeta failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not save site settings." };
  }
}

export async function updateSiteSlug(
  siteId: string,
  newSlugRaw: string,
): Promise<SiteActionResult> {
  await verifyAdminAction();
  const parsed = slugSchema.safeParse(newSlugRaw);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid slug.",
    };
  }
  const nextSlug = parsed.data;

  try {
    const { db } = await import("@/lib/firebase/admin");
    const siteRef = db.collection("sites").doc(siteId);

    const outcome = await db.runTransaction(async (tx) => {
      const siteSnap = await tx.get(siteRef);
      if (!siteSnap.exists) {
        return { ok: false as const, error: "Site not found." };
      }
      const oldSlug =
        typeof siteSnap.data()?.slug === "string"
          ? (siteSnap.data()?.slug as string)
          : "";
      if (oldSlug === nextSlug) {
        return { ok: true as const, slug: nextSlug };
      }

      const nextSlugRef = db.collection("slugs").doc(nextSlug);
      const existing = await tx.get(nextSlugRef);
      if (existing.exists) {
        return {
          ok: false as const,
          error: "That slug is already taken. Choose another one.",
        };
      }

      tx.set(nextSlugRef, { siteId });
      if (oldSlug) {
        tx.delete(db.collection("slugs").doc(oldSlug));
      }
      tx.update(siteRef, {
        slug: nextSlug,
        updatedAt: FieldValue.serverTimestamp(),
      });

      return { ok: true as const, slug: nextSlug };
    });

    if (outcome.ok) {
      revalidatePath(`/admin/sites/${siteId}`);
      revalidatePath("/admin/sites");
      if (outcome.slug) revalidatePath(`/w/${outcome.slug}`);
    }
    return outcome;
  } catch (error) {
    console.error(
      "updateSiteSlug failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update slug." };
  }
}

export async function updateSitePasscode(
  siteId: string,
  newPasscode: string | null,
): Promise<SiteActionResult> {
  await verifyAdminAction();

  try {
    const { db } = await import("@/lib/firebase/admin");
    if (newPasscode === null || newPasscode.trim() === "") {
      await db.collection("sites").doc(siteId).update({
        passcodeHash: FieldValue.delete(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    } else {
      const parsed = passcodeSchema.safeParse(newPasscode);
      if (!parsed.success) {
        return {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid passcode.",
        };
      }
      const passcodeHash = hashPasscode(parsed.data);
      await db.collection("sites").doc(siteId).update({
        passcodeHash,
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    revalidatePath(`/admin/sites/${siteId}`);
    return { ok: true };
  } catch (error) {
    console.error(
      "updateSitePasscode failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update passcode." };
  }
}

export async function saveSiteBlocks(
  siteId: string,
  blocks: SiteBlock[],
): Promise<SiteActionResult> {
  await verifyAdminAction();
  if (!Array.isArray(blocks) || blocks.length > 60) {
    return { ok: false, error: "Invalid blocks payload." };
  }

  const normalizedBlocks = blocks.map((block, index) => ({
    ...block,
    order: index + 1,
  }));

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db.collection("sites").doc(siteId).update({
      blocks: normalizedBlocks,
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath(`/admin/sites/${siteId}`);
    revalidatePath(`/admin/sites/${siteId}/preview`);
    return { ok: true };
  } catch (error) {
    console.error(
      "saveSiteBlocks failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not save blocks." };
  }
}

export async function setSiteStatus(
  siteId: string,
  nextStatus: SiteStatus,
): Promise<SiteActionResult> {
  await verifyAdminAction();
  if (!(SITE_STATUSES as readonly string[]).includes(nextStatus)) {
    return { ok: false, error: "Invalid site status." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    const siteRef = db.collection("sites").doc(siteId);
    const snap = await siteRef.get();
    if (!snap.exists) {
      return { ok: false, error: "Site not found." };
    }

    const slug = typeof snap.data()?.slug === "string" ? snap.data()?.slug : "";
    const updateData: Record<string, unknown> = {
      status: nextStatus,
      updatedAt: FieldValue.serverTimestamp(),
    };
    if (nextStatus === "published") {
      updateData.publishedAt = FieldValue.serverTimestamp();
    }

    await siteRef.update(updateData);
    revalidatePath(`/admin/sites/${siteId}`);
    revalidatePath(`/admin/sites/${siteId}/preview`);
    revalidatePath("/admin/sites");
    if (slug) revalidatePath(`/w/${slug}`);
    return { ok: true };
  } catch (error) {
    console.error(
      "setSiteStatus failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update publish status." };
  }
}

export async function registerSiteMedia(
  siteId: string,
  input: {
    mediaId: string;
    storagePath: string;
    kind: MediaKind;
    caption?: string;
    order: number;
  },
): Promise<SiteActionResult> {
  await verifyAdminAction();

  if (!input.storagePath.startsWith(`sites/${siteId}/`)) {
    return { ok: false, error: "Invalid storage path." };
  }

  try {
    const { db, bucket } = await import("@/lib/firebase/admin");
    const file = bucket().file(input.storagePath);
    const [exists] = await file.exists();
    if (!exists) {
      return { ok: false, error: "Uploaded file was not found in Storage." };
    }

    const [metadata] = await file.getMetadata();
    const sizeBytes = Number(metadata.size ?? 0);
    const contentType = String(metadata.contentType ?? "");
    const limits = UPLOAD_LIMITS[input.kind];

    if (
      sizeBytes > limits.maxBytes ||
      !(limits.allowedTypes as readonly string[]).includes(contentType)
    ) {
      await file.delete().catch(() => undefined);
      return {
        ok: false,
        error: `Uploaded file violated ${input.kind} limit (${limits.label}) and was removed.`,
      };
    }

    await db
      .collection("sites")
      .doc(siteId)
      .collection("media")
      .doc(input.mediaId)
      .set({
        kind: input.kind,
        path: input.storagePath,
        caption: input.caption?.trim() ?? "",
        order: input.order,
        createdAt: FieldValue.serverTimestamp(),
      });

    revalidatePath(`/admin/sites/${siteId}`);
    revalidatePath(`/admin/sites/${siteId}/preview`);
    return { ok: true };
  } catch (error) {
    console.error(
      "registerSiteMedia failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not save media metadata." };
  }
}

export async function deleteSiteMedia(
  siteId: string,
  mediaId: string,
): Promise<SiteActionResult> {
  await verifyAdminAction();

  try {
    const { db, bucket } = await import("@/lib/firebase/admin");
    const mediaRef = db
      .collection("sites")
      .doc(siteId)
      .collection("media")
      .doc(mediaId);
    const snap = await mediaRef.get();
    if (!snap.exists) {
      return { ok: false, error: "Media item not found." };
    }

    const path = typeof snap.data()?.path === "string" ? snap.data()?.path : "";
    if (path) {
      await bucket()
        .file(path)
        .delete({ ignoreNotFound: true })
        .catch(() => undefined);
    }

    await mediaRef.delete();
    revalidatePath(`/admin/sites/${siteId}`);
    revalidatePath(`/admin/sites/${siteId}/preview`);
    return { ok: true };
  } catch (error) {
    console.error(
      "deleteSiteMedia failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not delete media item." };
  }
}
