"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_OCCASION,
  OCCASION_MAP,
  type OccasionId,
  type OccasionTheme,
} from "@/data/brand";

interface OccasionThemeContextValue {
  occasion: OccasionId;
  theme: OccasionTheme;
  setOccasion: (next: OccasionId) => void;
}

const OccasionThemeContext = createContext<OccasionThemeContextValue | null>(
  null,
);

interface OccasionThemeProviderProps {
  children: ReactNode;
  defaultOccasion?: OccasionId;
}

export function OccasionThemeProvider({
  children,
  defaultOccasion = DEFAULT_OCCASION,
}: OccasionThemeProviderProps) {
  const [occasion, setOccasionState] = useState<OccasionId>(defaultOccasion);

  useEffect(() => {
    document.documentElement.setAttribute("data-occasion", occasion);
  }, [occasion]);

  const setOccasion = useCallback((next: OccasionId) => {
    setOccasionState(next);
  }, []);

  const value = useMemo<OccasionThemeContextValue>(
    () => ({
      occasion,
      theme: OCCASION_MAP[occasion],
      setOccasion,
    }),
    [occasion, setOccasion],
  );

  return (
    <OccasionThemeContext.Provider value={value}>
      {children}
    </OccasionThemeContext.Provider>
  );
}

export function useOccasionTheme(): OccasionThemeContextValue {
  const context = useContext(OccasionThemeContext);
  if (!context) {
    throw new Error(
      "useOccasionTheme must be used inside <OccasionThemeProvider>",
    );
  }
  return context;
}
