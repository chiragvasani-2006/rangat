"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils/cn";

export interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Subtle hardware-accelerated 3D tilt wrapper for desktop fine pointers.
 * Automatically stays flat on touch devices and when prefers-reduced-motion is on.
 */
export function Tilt3D({
  children,
  className,
  maxTilt = 9,
  glare = true,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.5 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.22 });
    }
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("relative [perspective:1200px]", className)}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        {glare ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.7), transparent 58%)`,
            }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
