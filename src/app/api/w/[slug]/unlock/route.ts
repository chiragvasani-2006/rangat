import { NextResponse } from "next/server";
import {
  createUnlockToken,
  getUnlockCookieName,
  verifyPasscode,
} from "@/lib/sites/crypto";
import { unlockSchema } from "@/lib/sites/types";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const UNLOCK_COOKIE_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(
    `unlock:${slug}:${ip}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a few minutes and try again." },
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
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = unlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter the passcode." },
      { status: 400 },
    );
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    const slugSnap = await db.collection("slugs").doc(slug.toLowerCase()).get();
    if (!slugSnap.exists) {
      return NextResponse.json({ error: "Site not found." }, { status: 404 });
    }

    const siteId = slugSnap.data()?.siteId;
    if (typeof siteId !== "string" || !siteId) {
      return NextResponse.json({ error: "Site not found." }, { status: 404 });
    }

    const siteSnap = await db.collection("sites").doc(siteId).get();
    if (!siteSnap.exists) {
      return NextResponse.json({ error: "Site not found." }, { status: 404 });
    }

    const passcodeHash = siteSnap.data()?.passcodeHash;
    if (typeof passcodeHash !== "string" || passcodeHash.length === 0) {
      return NextResponse.json({ ok: true });
    }

    if (!verifyPasscode(parsed.data.passcode, passcodeHash)) {
      return NextResponse.json(
        { error: "Incorrect passcode. Please try again." },
        { status: 401 },
      );
    }

    const token = createUnlockToken(siteId, passcodeHash);
    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: getUnlockCookieName(siteId),
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: UNLOCK_COOKIE_MAX_AGE_SECONDS,
    });
    return response;
  } catch (error) {
    console.error(
      "POST /api/w/[slug]/unlock failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not verify passcode right now." },
      { status: 500 },
    );
  }
}
