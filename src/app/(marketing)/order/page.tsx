import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderWizard } from "@/components/order/OrderWizard";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: `Order — ${BRAND.name}`,
  description:
    "Order your personal celebration website in four quick steps. Confirm on WhatsApp and pay by UPI.",
};

function OrderWizardFallback() {
  return (
    <div className="mx-auto max-w-4xl rounded-3xl border border-mist bg-white p-8 text-sm text-ink/70">
      Loading order steps…
    </div>
  );
}

export default function OrderPage() {
  return (
    <>
      <Section tone="white" spacing="md" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col gap-3">
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Start your order
          </h1>
          <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
            Choose your occasion and package, share your details, and we’ll open
            WhatsApp with your order number ready to send.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container>
          <Suspense fallback={<OrderWizardFallback />}>
            <OrderWizard />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
