"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";

interface ContactFormState {
  name: string;
  phone: string;
  message: string;
  website: string; // honeypot
}

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    phone: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const updateField = <K extends keyof ContactFormState>(
    key: K,
    value: ContactFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setSubmitError(
          payload.error ?? "We could not send your message. Please try again.",
        );
        return;
      }

      setSent(true);
      setForm({ name: "", phone: "", message: "", website: "" });
      setFieldErrors({});
    } catch {
      setSubmitError(
        "Network error while sending your message. Your text is saved — please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-3xl border border-mist bg-white p-8"
      >
        <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-ink">
          Message received
        </span>
        <h2 className="font-display text-3xl font-semibold text-ink">
          Thanks for reaching out
        </h2>
        <p className="text-base text-ink/75">
          We received your enquiry and will get back to you on WhatsApp.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-3xl border border-mist bg-white p-6 sm:p-8"
    >
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      {submitError ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-4 py-3 text-sm font-medium text-ink"
        >
          {submitError}
        </div>
      ) : null}

      <Input
        label="Your name *"
        value={form.name}
        onChange={(event) => updateField("name", event.target.value)}
        placeholder="Full name"
        error={fieldErrors.name}
        autoComplete="name"
        required
      />

      <Input
        label="Phone or WhatsApp number *"
        type="tel"
        inputMode="tel"
        value={form.phone}
        onChange={(event) => updateField("phone", event.target.value)}
        placeholder="e.g. 919876543210"
        error={fieldErrors.phone}
        autoComplete="tel"
        required
      />

      <Textarea
        label="How can we help? *"
        value={form.message}
        onChange={(event) => updateField("message", event.target.value)}
        placeholder="Ask about packages, delivery dates, custom ideas, or anything else..."
        error={fieldErrors.message}
        required
      />

      <div>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
