"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { useLockBodyScroll } from "@/components/hooks/use-lock-body-scroll";
import { ADMIN_PASSWORD } from "@/lib/admin";

const STORAGE_KEY = "laselection_admin_unlocked";
const REQUIRED_CLICKS = 5;
const CLICK_WINDOW_MS = 10_000;

interface AdminContextValue {
  isUnlocked: boolean;
  widgetOpen: boolean;
  openWidget: () => void;
  closeWidget: () => void;
  registerHomeClick: () => void;
  unlock: (password: string) => boolean;
  lock: () => void;
  token: string;
}

const AdminContext = createContext<AdminContextValue | null>(null);

/**
 * SUPABASE-READY: swap this static check for querying an
 * `admin_credentials` table (or Supabase Auth), e.g.:
 *
 *   const { data } = await supabase
 *     .from("admin_credentials")
 *     .select("password_hash")
 *     .eq("role", "owner")
 *     .single();
 *   return data && password === data.password_hash;
 */
export function checkAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [widgetOpen, setWidgetOpen] = useState(false);
  const clickTimes = useRef<number[]>([]);

  useLockBodyScroll(widgetOpen);

  useEffect(() => {
    if (typeof window !== "undefined" && window.sessionStorage.getItem(STORAGE_KEY)) {
      setIsUnlocked(true);
    }
  }, []);

  /** 5 clicks on the logo (home link) inside a 10s window opens the widget. */
  const registerHomeClick = useCallback(() => {
    const now = Date.now();
    clickTimes.current = clickTimes.current.filter((t) => now - t < CLICK_WINDOW_MS);
    clickTimes.current.push(now);
    if (clickTimes.current.length >= REQUIRED_CLICKS) {
      clickTimes.current = [];
      setWidgetOpen(true);
    }
  }, []);

  const openWidget = useCallback(() => setWidgetOpen(true), []);
  const closeWidget = useCallback(() => setWidgetOpen(false), []);

  const unlock = useCallback(
    (password: string) => {
      if (!checkAdminPassword(password)) return false;
      setIsUnlocked(true);
      setWidgetOpen(false);
      window.sessionStorage?.setItem(STORAGE_KEY, "1");
      router.push("/admin");
      return true;
    },
    [router]
  );

  const lock = useCallback(() => {
    window.sessionStorage?.removeItem(STORAGE_KEY);
    setIsUnlocked(false);
    setWidgetOpen(false);
    router.push("/");
  }, [router]);

  const value = useMemo(
    () => ({
      isUnlocked,
      widgetOpen,
      openWidget,
      closeWidget,
      registerHomeClick,
      unlock,
      lock,
      token: ADMIN_PASSWORD,
    }),
    [isUnlocked, widgetOpen, openWidget, closeWidget, registerHomeClick, unlock, lock]
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}