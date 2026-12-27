"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import type { OccasionTheme } from "@/data/brand";

export function PasscodeGate({
  slug,
  title,
  theme,
}: {
  slug: string;
  title: string;
  theme: OccasionTheme;
}) {
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`/api/w/${encodeURIComponent(slug)}/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(payload.error ?? "Incorrect passcode.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4 py-12"
      style={{ backgroundColor: theme.softHex }}
    >
      <div className="flex w-full max-w-md flex-col gap-6 rounded-3xl border border-mist bg-white p-7 text-center shadow-lg sm:p-9">
        <span
          aria-hidden="true"
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
          style={{ backgroundColor: theme.hex, color: theme.onHex }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>

        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-3xl font-semibold text-ink">
            {title}
          </h1>
          <p className="text-sm text-ink/75">
            This celebration website is protected. Enter the passcode to open
            it.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <Input
            label="Passcode"
            type="password"
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
            placeholder="Enter passcode"
            error={error ?? undefined}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-base font-semibold cursor-pointer transition-[filter,transform] duration-200 hover:brightness-95 motion-safe:active:scale-[0.98] disabled:opacity-50"
            style={{ backgroundColor: theme.hex, color: theme.onHex }}
          >
            {loading ? "Unlocking…" : "Open celebration"}
          </button>
        </form>
      </div>
    </div>
  );
}
