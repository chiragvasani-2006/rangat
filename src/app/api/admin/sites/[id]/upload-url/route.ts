import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/firebase/session";
import { UPLOAD_LIMITS, uploadRequestSchema } from "@/lib/sites/types";

function sanitizeFilename(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "file";
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: siteId } = await context.params;
  if (!siteId || siteId.length > 128) {
    return NextResponse.json({ error: "Invalid site ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = uploadRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid upload metadata." },
      { status: 400 },
    );
  }

  const { filename, contentType, size, kind } = parsed.data;
  const rules = UPLOAD_LIMITS[kind];

  if (!(rules.allowedTypes as readonly string[]).includes(contentType)) {
    return NextResponse.json(
      {
        error: `Unsupported ${kind} format. Allowed: ${rules.allowedTypes.join(", ")}.`,
      },
      { status: 400 },
    );
  }

  if (size > rules.maxBytes) {
    return NextResponse.json(
      {
        error: `File is too large. Maximum size for ${kind} is ${rules.label}.`,
      },
      { status: 400 },
    );
  }

  try {
    const { db, bucket } = await import("@/lib/firebase/admin");
    const siteSnap = await db.collection("sites").doc(siteId).get();
    if (!siteSnap.exists) {
      return NextResponse.json({ error: "Site not found." }, { status: 404 });
    }

    const mediaId = `${kind}-${Date.now()}-${randomBytes(4).toString("hex")}`;
    const safeName = sanitizeFilename(filename);
    const storagePath = `sites/${siteId}/${mediaId}-${safeName}`;

    const [uploadUrl] = await bucket()
      .file(storagePath)
      .getSignedUrl({
        version: "v4",
        action: "write",
        expires: Date.now() + 10 * 60 * 1000,
        contentType,
      });

    return NextResponse.json({
      mediaId,
      storagePath,
      uploadUrl,
      contentType,
    });
  } catch (error) {
    console.error(
      "POST /api/admin/sites/[id]/upload-url failed:",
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
