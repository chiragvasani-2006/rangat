export default function GlobalLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center gap-3 bg-pearl text-ink"
    >
      <span
        aria-hidden="true"
        className="h-8 w-8 rounded-full border-2 border-mist border-t-accent motion-safe:animate-spin"
      />
      <p className="text-sm font-medium text-ink/70">Loading…</p>
    </div>
  );
}
