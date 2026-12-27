"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, buttonClasses } from "@/components/ui/Button";
import { createSiteFromOrder } from "@/lib/sites/actions";

export function CreateSiteButton({
  orderId,
  existingSiteId,
}: {
  orderId: string;
  existingSiteId?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (existingSiteId) {
    return (
      <div className="flex flex-wrap gap-2">
        <Link
          href={`/admin/sites/${existingSiteId}`}
          className={buttonClasses({ variant: "ink", size: "md" })}
        >
          Open site editor
        </Link>
        <Link
          href={`/admin/sites/${existingSiteId}/preview`}
          className={buttonClasses({ variant: "outline", size: "md" })}
        >
          Preview
        </Link>
      </div>
    );
  }

  const handleCreate = () => {
    setError(null);
    startTransition(async () => {
      const result = await createSiteFromOrder(orderId);
      if (!result.ok || !result.siteId) {
        setError(result.error ?? "Could not create site.");
        return;
      }
      router.push(`/admin/sites/${result.siteId}`);
    });
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="primary" size="md" disabled={isPending} onClick={handleCreate}>
        {isPending ? "Creating site…" : "Create celebration site"}
      </Button>
      {error ? (
        <p role="alert" className="text-xs font-medium text-sindoor">
          {error}
        </p>
      ) : null}
    </div>
  );
}
