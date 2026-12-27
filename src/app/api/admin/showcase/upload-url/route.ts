import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/firebase/session";
import { UPLOAD_LIMITS } from "@/lib/sites/types";

const requestSchema = z.object({
  filename: z.string().trim().min(1).max(160),
  contentType: z.string().trim().min(3).max(120),
  size: z.number().int().positive(),
  target: z.string().trim().min(2).max(40),
});

function sanitize(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "image";
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid upload metadata." }, { status: 400 });
  }

  const { filename, contentType, size, target } = parsed.data;
  const rules = UPLOAD_LIMITS.image;

  if (!(rules.allowedTypes as readonly string[]).includes(contentType)) {
    return NextResponse.json(
      { error: `Unsupported image type. Use JPG, PNG, WebP or GIF.` },
      { status: 400 },
    );
  }
  if (size > rules.maxBytes) {
    return NextResponse.json(
      { error: `Image too large. Maximum size is ${rules.label}.` },
      { status: 400 },
    );
  }

  try {
    const { bucket } = await import("@/lib/firebase/admin");
    const safeTarget = sanitize(target);
    const storagePath = `showcase/${safeTarget}-${Date.now()}-${randomBytes(4).toString("hex")}-${sanitize(filename)}`;

    const [uploadUrl] = await bucket()
      .file(storagePath)
      .getSignedUrl({
        version: "v4",
        action: "write",
        expires: Date.now() + 10 * 60 * 1000,
        contentType,
      });

    return NextResponse.json({ uploadUrl, storagePath, contentType });
  } catch (error) {
    console.error(
      "POST /api/admin/showcase/upload-url failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      {
        error:
          "Could not generate upload URL. Confirm Firebase Storage and Blaze plan are enabled.",
      },
      { status: 500 },
    );
  }
}
