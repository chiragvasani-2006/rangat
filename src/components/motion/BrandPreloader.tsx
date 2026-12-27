"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { BRAND } from "@/data/brand";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

type LoaderMode = "initial" | "route";

const INITIAL_DURATION_MS = 1000;
const ROUTE_DURATION_MS = 460;

export function BrandPreloader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const [visible, setVisible] = useState(true);
  const [mode, setMode] = useState<LoaderMode>("initial");
  const [progress, setProgress] = useState(0);

  const rafRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const firstPathRef = useRef(true);

  const stopTimers = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const runLoader = (nextMode: LoaderMode, durationMs: number) => {
    stopTimers();

    if (prefersReduced) {
      setVisible(false);
      setProgress(100);
      return;
    }

    setMode(nextMode);
    setProgress(0);
    setVisible(true);

    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve so 0 → 100 feels silky and fast
      const eased = 1 - Math.pow(1 - linear, 2.4);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (linear < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setProgress(100);
        hideTimerRef.current = window.setTimeout(() => {
          setVisible(false);
          hideTimerRef.current = null;
        }, 120);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  // Run the full luxury 0% → 100% loader immediately on first page open / reload
  useEffect(() => {
    if (prefersReduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      return;
    }
    runLoader("initial", INITIAL_DURATION_MS);
    return stopTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  // Run a fast branded 0% → 100% transition loader when navigating between pages
  useEffect(() => {
    if (firstPathRef.current) {
      firstPathRef.current = false;
      return;
    }
    runLoader("route", ROUTE_DURATION_MS);
    return stopTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isInitial = mode === "initial";

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key={`rangat-loader-${mode}`}
          role="status"
          aria-live="polite"
          aria-label={`Loading RANGAT Digital ${progress}%`}
          initial={isInitial ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: isInitial ? 0.38 : 0.24, ease: EASE_RANGAT }}
          className={
            isInitial
              ? "rangat-stationery fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FBF7F2] px-6 text-center"
              : "fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#FBF7F2]/92 px-6 text-center backdrop-blur-md"
          }
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#7A0F2E]/10 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center gap-4">
            <motion.div
              initial={
                isInitial
                  ? { opacity: 1, scale: 0.92, rotate: -6 }
                  : { opacity: 0, scale: 0.9 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: isInitial ? 0.5 : 0.25, ease: EASE_RANGAT }}
            >
              <Logo
                tone="light"
                variant="mark"
                size="lg"
                className={isInitial ? "h-20 w-20" : "h-14 w-14"}
              />
            </motion.div>

            <div className="flex flex-col items-center gap-1">
              <span
                className={
                  isInitial
                    ? "font-display text-3xl font-semibold tracking-wide text-[#2A0B16] sm:text-4xl"
                    : "font-display text-2xl font-semibold tracking-wide text-[#2A0B16]"
                }
              >
                RANGAT
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#8A6327]">
                Digital
              </span>
              {isInitial ? (
                <p
                  lang="gu"
                  className="mt-1.5 font-gu text-base text-[#68525A] sm:text-lg"
                >
                  {BRAND.taglineGu}
                </p>
              ) : null}
            </div>

            {/* Smooth gold-to-burgundy progress bar + live 0% → 100% counter */}
            <div className="mt-2 flex w-48 flex-col items-center gap-2 sm:w-56">
              <div
                aria-hidden="true"
                className="h-1 w-full overflow-hidden rounded-full bg-[#EADCC6]"
              >
                <div
                  className="h-full rounded-full transition-[width] duration-75 ease-linear"
                  style={{
                    width: `${progress}%`,
                    backgroundImage:
                      "linear-gradient(90deg, #C9A46A 0%, #D93B67 55%, #7A0F2E 100%)",
                  }}
                />
              </div>

              <span className="font-sans text-xs font-semibold tracking-[0.18em] text-[#8A6327] tabular-nums">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
