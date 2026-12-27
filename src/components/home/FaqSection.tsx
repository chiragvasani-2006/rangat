import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FAQ_ITEMS } from "@/data/catalog";

export function FaqSection() {
  return (
    <Section
      tone="white"
      spacing="lg"
      className="border-t border-mist"
      aria-labelledby="faq-heading"
    >
      <Container className="flex flex-col gap-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <h2
              id="faq-heading"
              className="text-3xl font-semibold leading-tight text-ink sm:text-4xl"
            >
              Common questions
            </h2>
            <p className="text-base text-ink/75">
              Everything you need to know before ordering on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-mist rounded-3xl border border-mist bg-pearl px-5 sm:px-8 lg:col-span-8">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-mist bg-white font-sans text-lg font-medium text-ink transition-transform duration-200 ease-[cubic-bezier(.22,1,.36,1)] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-3 pb-1 text-sm leading-relaxed text-ink/80 sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
