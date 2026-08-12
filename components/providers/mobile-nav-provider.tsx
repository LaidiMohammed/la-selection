"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface MobileNavContextValue {
  /** True while the sticky buy bar replaces the bottom dock (product page). */
  buyBarActive: boolean;
  setBuyBarActive: (active: boolean) => void;
}

const MobileNavContext = createContext<MobileNavContextValue | null>(null);

export function MobileNavProvider({ children }: { children: ReactNode }) {
  const [buyBarActive, setBuyBarActive] = useState(false);

  const value = useMemo(() => ({ buyBarActive, setBuyBarActive }), [buyBarActive]);

  return <MobileNavContext.Provider value={value}>{children}</MobileNavContext.Provider>;
}

export function useMobileNav(): MobileNavContextValue {
  const ctx = useContext(MobileNavContext);
  if (!ctx) throw new Error("useMobileNav must be used within MobileNavProvider");
  return ctx;
}