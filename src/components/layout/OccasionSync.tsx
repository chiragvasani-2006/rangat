"use client";

import { useEffect } from "react";
import { useOccasionTheme } from "@/components/layout/OccasionThemeProvider";
import type { OccasionId } from "@/data/brand";

export function OccasionSync({ occasion }: { occasion: OccasionId }) {
  const { setOccasion } = useOccasionTheme();

  useEffect(() => {
    setOccasion(occasion);
  }, [occasion, setOccasion]);

  return null;
}
