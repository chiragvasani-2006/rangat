"use server";

import { revalidatePath } from "next/cache";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";
import { CATEGORIES } from "@/data/catalog";
import type { Category } from "@/data/packages";
import { verifyAdminAction } from "@/lib/firebase/session";

const safeImageUrl = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://"),
    "Use a local path starting with / or a valid https:// URL.",
  );

const categoryOverrideSchema = z.object({
  category: z.enum(
    CATEGORIES as [
      "birthday",
      "wedding",
      "anniversary",
      "love-story",
      "surprise",
    ],
  ),
  title: z.string().trim().max(80).optional().default(""),
  summary: z.string().trim().max(240).optional().default(""),
  imageUrl: safeImageUrl.optional().default(""),
  storagePath: z.string().trim().max(260).optional().default(""),
});

export interface ConfigActionResult {
  ok: boolean;
  error?: string;
}

export async function saveCategoryShowcase(input: {
  category: Category;
  title: string;
  summary: string;
  imageUrl: string;
  storagePath?: string;
}): Promise<ConfigActionResult> {
  await verifyAdminAction();
  const parsed = categoryOverrideSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid template settings.",
    };
  }

  const { category, title, summary, imageUrl, storagePath } = parsed.data;
  if (storagePath && !storagePath.startsWith("showcase/")) {
    return { ok: false, error: "Invalid storage path." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db
      .collection("config")
      .doc("showcase")
      .set(
        {
          categories: {
            [category]: {
              title,
              summary,
              imageUrl,
              storagePath,
            },
          },
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );

    revalidatePath("/");
    revalidatePath("/demos");
    revalidatePath(`/${category}`);
    revalidatePath("/admin/templates");
    return { ok: true };
  } catch (error) {
    console.error(
      "saveCategoryShowcase failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not save template changes." };
  }
}

export async function resetCategoryShowcase(
  category: Category,
): Promise<ConfigActionResult> {
  await verifyAdminAction();

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db
      .collection("config")
      .doc("showcase")
      .set(
        {
          categories: {
            [category]: FieldValue.delete(),
          },
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );

    revalidatePath("/");
    revalidatePath("/demos");
    revalidatePath(`/${category}`);
    revalidatePath("/admin/templates");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not reset category." };
  }
}

export async function saveBannerShowcase(input: {
  bannerImageUrl: string;
  bannerStoragePath?: string;
}): Promise<ConfigActionResult> {
  await verifyAdminAction();
  const parsed = safeImageUrl.safeParse(input.bannerImageUrl);
  if (!parsed.success) {
    return { ok: false, error: "Please provide a valid banner image URL." };
  }
  const storagePath = input.bannerStoragePath?.trim() ?? "";
  if (storagePath && !storagePath.startsWith("showcase/")) {
    return { ok: false, error: "Invalid banner storage path." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db
      .collection("config")
      .doc("showcase")
      .set(
        {
          bannerImageUrl: parsed.data,
          bannerStoragePath: storagePath,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );

    revalidatePath("/");
    revalidatePath("/admin/templates");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not save banner image." };
  }
}
