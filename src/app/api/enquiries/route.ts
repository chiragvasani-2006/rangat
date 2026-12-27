import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";
import { enquirySchema, extractFieldErrors } from "@/lib/validation/order";

const RATE_LIMIT_MAX = 6;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(
    `enquiries:${ip}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many messages sent recently. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors: extractFieldErrors(parsed.error.issues),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot trap: reject without writing to Firestore.
  if (data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Unable to process submission." },
      { status: 400 },
    );
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    const ref = await db.collection("enquiries").add({
      name: data.name,
      phone: data.phone,
      message: data.message,
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ id: ref.id }, { status: 201 });
  } catch (error) {
    console.error(
      "POST /api/enquiries failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      {
        error:
          "We could not send your message right now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }
}
