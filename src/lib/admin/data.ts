import "server-only";
import { CATEGORIES } from "@/data/catalog";
import type { Category, Tier } from "@/data/packages";
import { requireAdminSession } from "@/lib/firebase/session";
import {
  isEnquiryStatus,
  isOrderStatus,
  PAYMENT_STATUSES,
  type EnquiryRecord,
  type OrderRecord,
  type PaymentStatus,
} from "@/lib/admin/types";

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

function asPaymentStatus(value: unknown): PaymentStatus {
  if (
    typeof value === "string" &&
    (PAYMENT_STATUSES as readonly string[]).includes(value)
  ) {
    return value as PaymentStatus;
  }
  return "unpaid";
}

function mapOrderDoc(id: string, data: Record<string, unknown>): OrderRecord {
  const rawPrice = data.priceAtOrder;
  const rawRevisions = data.revisionsUsed;

  return {
    id,
    orderNo: typeof data.orderNo === "string" ? data.orderNo : id.slice(0, 8),
    category: asCategory(data.category),
    tier: asTier(data.tier),
    priceAtOrder: typeof rawPrice === "number" ? rawPrice : 0,
    customerName:
      typeof data.customerName === "string" ? data.customerName : "Unknown",
    phone: typeof data.phone === "string" ? data.phone : "",
    email: typeof data.email === "string" ? data.email : undefined,
    occasionDate:
      typeof data.occasionDate === "string" ? data.occasionDate : "",
    notes: typeof data.notes === "string" ? data.notes : "",
    status: isOrderStatus(
      typeof data.status === "string" ? data.status : undefined,
    )
      ? (data.status as OrderRecord["status"])
      : "new",
    paymentStatus: asPaymentStatus(data.paymentStatus),
    revisionsUsed:
      typeof rawRevisions === "number" && Number.isFinite(rawRevisions)
        ? Math.max(0, Math.floor(rawRevisions))
        : 0,
    siteId: typeof data.siteId === "string" ? data.siteId : undefined,
    consentAt: toIsoString(data.consentAt),
    createdAt: toIsoString(data.createdAt),
    updatedAt: toIsoString(data.updatedAt),
  };
}

export async function listOrders(statusFilter?: string): Promise<OrderRecord[]> {
  await requireAdminSession();
  const { db } = await import("@/lib/firebase/admin");

  const snap = await db
    .collection("orders")
    .orderBy("createdAt", "desc")
    .limit(200)
    .get();

  const orders = snap.docs.map((doc) => mapOrderDoc(doc.id, doc.data()));

  if (statusFilter && isOrderStatus(statusFilter)) {
    return orders.filter((order) => order.status === statusFilter);
  }
  return orders;
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  await requireAdminSession();
  if (!id || id.length > 128) return null;

  const { db } = await import("@/lib/firebase/admin");
  const snap = await db.collection("orders").doc(id).get();
  if (!snap.exists) return null;

  const data = snap.data();
  if (!data) return null;
  return mapOrderDoc(snap.id, data);
}

export async function listEnquiries(
  statusFilter?: string,
): Promise<EnquiryRecord[]> {
  await requireAdminSession();
  const { db } = await import("@/lib/firebase/admin");

  const snap = await db
    .collection("enquiries")
    .orderBy("createdAt", "desc")
    .limit(200)
    .get();

  const enquiries: EnquiryRecord[] = snap.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      name: typeof data.name === "string" ? data.name : "Unknown",
      phone: typeof data.phone === "string" ? data.phone : "",
      message: typeof data.message === "string" ? data.message : "",
      status: isEnquiryStatus(
        typeof data.status === "string" ? data.status : undefined,
      )
        ? (data.status as EnquiryRecord["status"])
        : "new",
      createdAt: toIsoString(data.createdAt),
    };
  });

  if (statusFilter && isEnquiryStatus(statusFilter)) {
    return enquiries.filter((item) => item.status === statusFilter);
  }
  return enquiries;
}
