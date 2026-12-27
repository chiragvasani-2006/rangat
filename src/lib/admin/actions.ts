"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FieldValue } from "firebase-admin/firestore";
import {
  enquiryStatusSchema,
  orderStatusSchema,
  paymentStatusSchema,
  revisionsUsedSchema,
} from "@/lib/admin/types";
import {
  SESSION_COOKIE_NAME,
  verifyAdminAction,
} from "@/lib/firebase/session";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

export async function updateOrderStatus(
  orderId: string,
  nextStatus: string,
): Promise<ActionResult> {
  await verifyAdminAction();
  const parsed = orderStatusSchema.safeParse(nextStatus);
  if (!parsed.success || !orderId) {
    return { ok: false, error: "Invalid order status." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db.collection("orders").doc(orderId).update({
      status: parsed.data,
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    return { ok: true };
  } catch (error) {
    console.error(
      "updateOrderStatus failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update order status." };
  }
}

export async function updateOrderPaymentStatus(
  orderId: string,
  nextPaymentStatus: string,
): Promise<ActionResult> {
  await verifyAdminAction();
  const parsed = paymentStatusSchema.safeParse(nextPaymentStatus);
  if (!parsed.success || !orderId) {
    return { ok: false, error: "Invalid payment status." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db.collection("orders").doc(orderId).update({
      paymentStatus: parsed.data,
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    return { ok: true };
  } catch (error) {
    console.error(
      "updateOrderPaymentStatus failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update payment status." };
  }
}

export async function updateOrderRevisions(
  orderId: string,
  revisionsUsed: number,
): Promise<ActionResult> {
  await verifyAdminAction();
  const parsed = revisionsUsedSchema.safeParse(revisionsUsed);
  if (!parsed.success || !orderId) {
    return { ok: false, error: "Revisions must be a whole number from 0 to 99." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db.collection("orders").doc(orderId).update({
      revisionsUsed: parsed.data,
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    return { ok: true };
  } catch (error) {
    console.error(
      "updateOrderRevisions failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update revisions." };
  }
}

export async function updateEnquiryStatus(
  enquiryId: string,
  nextStatus: string,
): Promise<ActionResult> {
  await verifyAdminAction();
  const parsed = enquiryStatusSchema.safeParse(nextStatus);
  if (!parsed.success || !enquiryId) {
    return { ok: false, error: "Invalid enquiry status." };
  }

  try {
    const { db } = await import("@/lib/firebase/admin");
    await db.collection("enquiries").doc(enquiryId).update({
      status: parsed.data,
    });
    revalidatePath("/admin");
    revalidatePath("/admin/enquiries");
    return { ok: true };
  } catch (error) {
    console.error(
      "updateEnquiryStatus failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { ok: false, error: "Could not update enquiry status." };
  }
}

export async function signOutAdmin(): Promise<never> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (sessionCookie) {
    try {
      const { adminAuth } = await import("@/lib/firebase/admin");
      const decoded = await adminAuth
        .verifySessionCookie(sessionCookie)
        .catch(() => null);
      if (decoded) {
        await adminAuth.revokeRefreshTokens(decoded.uid).catch(() => undefined);
      }
    } catch {
      // Proceed to clear cookie and redirect.
    }
  }

  cookieStore.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  redirect("/admin/login");
}
