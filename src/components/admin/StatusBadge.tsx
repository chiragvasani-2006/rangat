import {
  ENQUIRY_STATUS_LABELS,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  type EnquiryStatus,
  type OrderStatus,
  type PaymentStatus,
} from "@/lib/admin/types";
import { cn } from "@/lib/utils/cn";

const ORDER_STATUS_STYLE: Record<OrderStatus, string> = {
  new: "bg-[#FEF3E2] text-[#7A4700] border-[#F2920C]/40",
  confirmed: "bg-[#E5F4F5] text-[#005E63] border-[#007A80]/40",
  collecting: "bg-[#FDECF2] text-[#8F1944] border-[#E2457A]/40",
  designing: "bg-[#F4EBF5] text-[#541857] border-[#6E2171]/40",
  review: "bg-mist text-ink border-ink/20",
  delivered: "bg-[#E6F4EC] text-[#145C36] border-[#167C46]/35",
  cancelled: "bg-[#FCE8EC] text-[#8F0E25] border-[#B4132F]/35",
};

const PAYMENT_STATUS_STYLE: Record<PaymentStatus, string> = {
  unpaid: "bg-[#FCE8EC] text-[#8F0E25] border-[#B4132F]/30",
  advance: "bg-[#FEF3E2] text-[#7A4700] border-[#F2920C]/35",
  paid: "bg-[#E6F4EC] text-[#145C36] border-[#167C46]/35",
};

const ENQUIRY_STATUS_STYLE: Record<EnquiryStatus, string> = {
  new: "bg-[#FEF3E2] text-[#7A4700] border-[#F2920C]/40",
  replied: "bg-[#E6F4EC] text-[#145C36] border-[#167C46]/35",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        ORDER_STATUS_STYLE[status],
      )}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        PAYMENT_STATUS_STYLE[status],
      )}
    >
      {PAYMENT_STATUS_LABELS[status]}
    </span>
  );
}

export function EnquiryStatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        ENQUIRY_STATUS_STYLE[status],
      )}
    >
      {ENQUIRY_STATUS_LABELS[status]}
    </span>
  );
}
