"use client";

import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-pearl px-4 py-16 text-center">
      <Container className="flex max-w-lg flex-col items-center gap-5">
        <Logo tone="light" size="md" />
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Something went wrong
        </h1>
        <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
          Please try again in a moment, or head back to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
