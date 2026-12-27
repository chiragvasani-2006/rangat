"use client";

import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function MarketingError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-pearl py-20 text-center">
      <Container className="flex max-w-lg flex-col items-center gap-4">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Couldn’t load this page
        </h1>
        <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
          Please try again or explore another page.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button variant="primary" onClick={reset}>
            Try again
          </Button>
          <Link href="/" className={buttonClasses({ variant: "outline" })}>
            Back home
          </Link>
        </div>
      </Container>
    </div>
  );
}
