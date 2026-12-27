import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-pearl px-4 py-16 text-center">
      <Container className="flex max-w-lg flex-col items-center gap-5">
        <Logo tone="light" size="md" />
        <p className="font-display text-7xl font-semibold text-ink/20 tabular-nums">
          404
        </p>
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          We couldn’t find that page
        </h1>
        <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
          The link may have moved, expired, or been mistyped. Head back home or
          explore our celebration packages.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className={buttonClasses({ variant: "primary" })}>
            Back home
          </Link>
          <Link
            href="/packages"
            className={buttonClasses({ variant: "outline" })}
          >
            See packages
          </Link>
        </div>
      </Container>
    </div>
  );
}
