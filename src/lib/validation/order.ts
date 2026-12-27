import { z } from "zod";
import { CATEGORIES } from "@/data/catalog";

const CATEGORY_VALUES = CATEGORIES as [
  "birthday",
  "wedding",
  "anniversary",
  "love-story",
  "surprise",
];

const TIER_VALUES = ["silver", "gold", "premium"] as const;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, "");
}

function isValidIsoDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const parsed = Date.parse(`${value}T00:00:00+05:30`);
  if (Number.isNaN(parsed)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  );
}

export const orderSchema = z.object({
  category: z.enum(CATEGORY_VALUES),
  tier: z.enum(TIER_VALUES),
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .transform(normalizePhoneDigits)
    .refine(
      (digits) => digits.length >= 10 && digits.length <= 15,
      "Please enter a valid WhatsApp number (10 to 15 digits).",
    ),
  email: z
    .string()
    .trim()
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined))
    .refine(
      (val) => val === undefined || z.email().safeParse(val).success,
      "Please enter a valid email address.",
    ),
  occasionDate: z
    .string()
    .trim()
    .refine(isValidIsoDate, "Please choose a valid occasion date."),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1000 characters or fewer.")
    .optional()
    .default(""),
  consent: z.literal(true, {
    message: "Please agree so we can contact you about your order.",
  }),
  website: z.string().max(200).optional().default(""),
});

export type OrderInput = z.infer<typeof orderSchema>;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .transform(normalizePhoneDigits)
    .refine(
      (digits) => digits.length >= 10 && digits.length <= 15,
      "Please enter a valid phone or WhatsApp number (10 to 15 digits).",
    ),
  message: z
    .string()
    .trim()
    .min(5, "Please write a short message (at least 5 characters).")
    .max(1500, "Message must be 1500 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function extractFieldErrors(
  issues: readonly z.core.$ZodIssue[],
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

export function formatWhatsAppOrderMessage(params: {
  packageName: string;
  occasion: string;
  price: number;
  name: string;
  date: string;
  orderNo: string;
}): string {
  return `Hello RANGAT, I want the ${params.packageName} (${params.occasion}, ₹${params.price}). Name: ${params.name}. Date: ${params.date}. Order: ${params.orderNo}.`;
}
