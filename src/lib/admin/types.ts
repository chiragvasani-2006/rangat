import { z } from "zod";
import type { Category, Tier } from "@/data/packages";

export const ORDER_STATUSES = [
  "new",
  "confirmed",
  "collecting",
  "designing",
  "review",
  "delivered",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_STATUSES = ["unpaid", "advance", "paid"] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const ENQUIRY_STATUSES = ["new", "replied"] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "New",
  confirmed: "Confirmed",
  collecting: "Collecting media",
  designing: "Designing",
  review: "In review",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: "Unpaid",
  advance: "Advance paid",
  paid: "Paid",
};

export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: "New",
  replied: "Replied",
};

export interface OrderRecord {
  id: string;
  orderNo: string;
  category: Category;
  tier: Tier;
  priceAtOrder: number;
  customerName: string;
  phone: string;
  email?: string;
  occasionDate: string;
  notes: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  revisionsUsed: number;
  siteId?: string;
  consentAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string | null;
}

export const orderStatusSchema = z.enum(ORDER_STATUSES);
export const paymentStatusSchema = z.enum(PAYMENT_STATUSES);
export const revisionsUsedSchema = z.number().int().min(0).max(99);
export const enquiryStatusSchema = z.enum(ENQUIRY_STATUSES);

export const sessionTokenSchema = z.object({
  idToken: z.string().min(20).max(10000),
});

export function isOrderStatus(value: string | undefined): value is OrderStatus {
  return (
    value !== undefined &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function isEnquiryStatus(
  value: string | undefined,
): value is EnquiryStatus {
  return (
    value !== undefined &&
    (ENQUIRY_STATUSES as readonly string[]).includes(value)
  );
}
