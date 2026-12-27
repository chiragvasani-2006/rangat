import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getOccasionForCategory } from "@/data/catalog";
import { PACKAGES } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";
import { normalizeIstIso } from "@/lib/utils/ist";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";
import {
  extractFieldErrors,
  formatWhatsAppOrderMessage,
  orderSchema,
} from "@/lib/validation/order";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(
    `orders:${ip}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Too many order attempts. Please wait a few minutes and try again.",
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

  const parsed = orderSchema.safeParse(body);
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

  // Honeypot trap: silently reject bot submissions without writing to Firestore.
  if (data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Unable to process submission." },
      { status: 400 },
    );
  }

  // Always compute price strictly on the server from docs/packages.ts.
  const selectedPackage = PACKAGES.find(
    (pkg) => pkg.category === data.category && pkg.tier === data.tier,
  );
  if (!selectedPackage) {
    return NextResponse.json(
      { error: "Selected package could not be found." },
      { status: 400 },
    );
  }

  const occasionTheme = getOccasionForCategory(data.category);

  try {
    const { db } = await import("@/lib/firebase/admin");
    const counterRef = db.collection("counters").doc("orders");
    const orderRef = db.collection("orders").doc();

    const orderNo = await db.runTransaction(async (tx) => {
      const counterSnap = await tx.get(counterRef);
      const rawNext = counterSnap.exists
        ? counterSnap.data()?.next
        : undefined;
      const currentNumber =
        typeof rawNext === "number" && Number.isInteger(rawNext) && rawNext >= 1
          ? rawNext
          : 1;
      const formattedOrderNo = `RG-${String(currentNumber).padStart(4, "0")}`;

      tx.set(counterRef, { next: currentNumber + 1 }, { merge: true });

      const orderDoc: Record<string, unknown> = {
        orderNo: formattedOrderNo,
        category: data.category,
        tier: data.tier,
        priceAtOrder: selectedPackage.price,
        customerName: data.customerName,
        phone: data.phone,
        occasionDate: normalizeIstIso(data.occasionDate),
        notes: data.notes,
        status: "new",
        paymentStatus: "unpaid",
        revisionsUsed: 0,
        consentAt: FieldValue.serverTimestamp(),
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };

      if (data.email) {
        orderDoc.email = data.email;
      }

      tx.set(orderRef, orderDoc);
      return formattedOrderNo;
    });

    const whatsappMessage = formatWhatsAppOrderMessage({
      packageName: selectedPackage.name,
      occasion: occasionTheme.label,
      price: selectedPackage.price,
      name: data.customerName,
      date: data.occasionDate,
      orderNo,
    });

    const whatsappUrl = getWhatsAppUrl(whatsappMessage);

    return NextResponse.json(
      {
        orderId: orderRef.id,
        orderNo,
        packageName: selectedPackage.name,
        occasion: occasionTheme.label,
        priceAtOrder: selectedPackage.price,
        whatsappMessage,
        whatsappUrl,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error(
      "POST /api/orders failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      {
        error:
          "We could not save your order right now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }
}
