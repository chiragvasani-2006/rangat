import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { OCCASIONS } from "@/data/brand";
import { HOW_IT_WORKS_STEPS } from "@/data/catalog";

export function HowItWorksSection() {
  return (
    <Section
      id="how-it-works"
      tone="white"
      spacing="lg"
      className="scroll-mt-24 border-t border-mist"
      aria-labelledby="how-it-works-heading"
    >
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-mist bg-pearl px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink/70">
            How it works
          </span>
          <h2
            id="how-it-works-heading"
            className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Create. Personalize. Celebrate.
          </h2>
          <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
            Four simple steps from picking your colour to sharing your link.
          </p>
        </div>

        <div className="relative">
          {/* Desktop glowing connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-[#F2920C] via-[#B4132F] to-[#007A80] opacity-40 lg:block"
          />

          <ol className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const colour = OCCASIONS[index] ?? OCCASIONS[0];
              return (
                <li
                  key={step.number}
                  className="flex flex-col items-center gap-4 rounded-3xl border border-mist bg-pearl p-6 text-center transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:shadow-[0_18px_36px_-22px_rgba(25,19,56,0.28)] motion-safe:hover:-translate-y-1"
                >
                  <span
                    className="rangat-glow-pulse flex h-12 w-12 items-center justify-center rounded-2xl font-display text-xl font-semibold shadow-md tabular-nums"
                    style={{
                      backgroundImage: colour.buttonGradient,
                      color: colour.onHex,
                    }}
                  >
                    {step.number}
                  </span>
                  <p className="text-base font-semibold leading-snug text-ink">
                    {step.title}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="flex justify-center">
          <Link
            href="/order"
            className={buttonClasses({
              variant: "primary",
              size: "lg",
              className: "shadow-md",
            })}
          >
            Start your website →
          </Link>
        </div>
      </Container>
    </Section>
  );
}
