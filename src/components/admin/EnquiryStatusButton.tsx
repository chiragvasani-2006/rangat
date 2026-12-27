"use client";

import { useState, useTransition } from "react";
import { updateEnquiryStatus } from "@/lib/admin/actions";
import type { EnquiryStatus } from "@/lib/admin/types";

export function EnquiryStatusButton({
  enquiryId,
  status,
}: {
  enquiryId: string;
  status: EnquiryStatus;
}) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const nextStatus: EnquiryStatus = status === "new" ? "replied" : "new";

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          setError(null);
          startTransition(async () => {
            const result = await updateEnquiryStatus(enquiryId, nextStatus);
            if (!result.ok) {
              setError(result.error ?? "Failed");
            }
          });
        }}
        className="inline-flex min-h-9 items-center rounded-full border border-ink/25 bg-white px-4 text-xs font-semibold text-ink cursor-pointer transition-colors duration-200 hover:border-ink disabled:opacity-50"
      >
        {isPending
          ? "Updating…"
          : status === "new"
            ? "Mark replied"
            : "Mark new"}
      </button>
      {error ? (
        <span role="alert" className="text-xs font-medium text-sindoor">
          {error}
        </span>
      ) : null}
    </div>
  );
}
