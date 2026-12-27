"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "link" | "open" | "hidden";

const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [data-cursor="text"]';
const OPEN_SELECTOR = '[data-cursor="open"]';
const LINK_SELECTOR =
  'a, button, [role="button"], [role="radio"], summary, [data-cursor="link"]';

function getCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest(TEXT_INPUT_SELECTOR)) return "hidden";
  if (target.closest(OPEN_SELECTOR)) return "open";
  if (target.closest(LINK_SELECTOR)) return "link";
  return "default";
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 380, damping: 32, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 380, damping: 32, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    evaluate();
    finePointer.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);

    return () => {
      finePointer.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.removeAttribute("data-custom-cursor");
      return;
    }

    document.documentElement.setAttribute("data-custom-cursor", "on");

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        setVisible(false);
        setEnabled(false);
        return;
      }

      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
      setMode(getCursorMode(event.target));
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        setVisible(false);
        setEnabled(false);
        return;
      }
      setPressed(true);
    };

    const handlePointerUp = () => setPressed(false);
    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.documentElement.removeAttribute("data-custom-cursor");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isHidden = !visible || mode === "hidden";
  const isOpen = mode === "open";
  const isLink = mode === "link";

  const ringSize = isOpen ? 64 : isLink ? 48 : 34;
  const ringScale = pressed ? 0.88 : 1;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          initial={false}
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: isHidden ? 0 : 1,
            scale: ringScale,
            backgroundColor: isOpen
              ? "var(--accent)"
              : isLink
                ? "color-mix(in srgb, var(--accent) 16%, transparent)"
                : "transparent",
            borderColor: isOpen
              ? "var(--accent)"
              : "color-mix(in srgb, var(--accent) 70%, transparent)",
          }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px]"
        >
          {isOpen ? (
            <span
              className="text-xs font-semibold tracking-wide"
              style={{ color: "var(--accent-contrast)" }}
            >
              Open
            </span>
          ) : null}
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: rawX, y: rawY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          initial={false}
          animate={{
            opacity: isHidden || isOpen ? 0 : 1,
            scale: isLink ? 0.55 : pressed ? 1.25 : 1,
          }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </motion.div>
    </div>
  );
}
