"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { useCart } from "@/components/providers/cart-provider";
import { useSearch } from "@/components/providers/search-provider";
import { useAdmin } from "@/components/providers/admin-provider";
import { useLockBodyScroll } from "@/components/hooks/use-lock-body-scroll";
import { navLinks, shopSubLinks } from "@/data/site";
import { cn } from "@/lib/utils";

function NavLink({ label, href, onClick }: { label: string; href: string; onClick?: () => void }) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group relative py-2 text-[13px] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
        isActive ? "text-gold-light" : "text-white/75 hover:text-white"
      )}
    >
      {label}
      <span
        className={cn(
          "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold-light transition-transform duration-300 group-hover:scale-x-100",
          isActive && "scale-x-100"
        )}
        aria-hidden="true"
      />
    </Link>
  );
}

function ShopDropdown({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const isActive = pathname === "/shop";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "group relative flex items-center gap-1.5 py-2 text-[13px] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
          isActive || open ? "text-gold-light" : "text-white/75 hover:text-white"
        )}
      >
        Shop
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")}
          aria-hidden="true"
        />
        <span
          className={cn(
            "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold-light transition-transform duration-300",
            open && "scale-x-100",
            !open && "group-hover:scale-x-100"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3"
            role="menu"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-lift backdrop-blur-xl">
              {shopSubLinks.map((link) => {
                const active = pathname === link.href.split("?")[0];
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-4 py-2.5 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors",
                      active
                        ? "text-gold-light"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.label}
                    <ArrowRight
                      className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { count, openCart, bounceKey } = useCart();
  const { openSearch } = useSearch();
  const { isUnlocked, registerHomeClick } = useAdmin();
  const pathname = usePathname();

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) setAccountOpen(false);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 shadow-card backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8 lg:px-12" aria-label="Main">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
          <Logo onClick={registerHomeClick} />
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          <ShopDropdown pathname={pathname} />
          {navLinks
            .filter((link) => link.label !== "Shop")
            .map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          {isUnlocked && <NavLink label="Admin" href="/admin" />}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-white/75 transition-all duration-300 hover:bg-white/5 hover:text-white active:scale-90"
            aria-label="Search products"
          >
            <Search className="h-[19px] w-[19px]" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              className="hidden h-[44px] w-[44px] items-center justify-center rounded-full text-white/75 transition-all duration-300 hover:bg-white/5 hover:text-white active:scale-90 sm:inline-flex"
              aria-label="Account"
              aria-expanded={accountOpen}
            >
              <User className="h-[19px] w-[19px]" />
            </button>
            <AnimatePresence>
              {accountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-12 w-56 rounded-2xl border border-white/10 bg-ink-900 p-2 shadow-lift"
                >
                  <p className="px-3 py-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
                    My Account
                  </p>
                  <Link
                    href="/cart"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <ShoppingBag className="h-4 w-4" /> Orders
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <ChevronDown className="h-4 w-4 -rotate-90" /> Support
                  </Link>
                  <p className="mt-1 border-t border-white/5 px-3 pt-2 text-[10px] uppercase tracking-[0.2em] text-white/35">
                    Auth ships with Supabase
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-white/75 transition-all duration-300 hover:bg-white/5 hover:text-white active:scale-90"
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag className="h-[19px] w-[19px]" />
            <AnimatePresence mode="popLayout">
              {count > 0 && (
                <motion.span
                  key={bounceKey}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.4, 1.25, 1], opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink-950"
                  aria-live="polite"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink-950/98 backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
              <Logo onClick={registerHomeClick} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-white/80 hover:bg-white/5"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-8" aria-label="Mobile">
              {navLinks.map((link, i) =>
                link.label === "Shop" ? (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setMobileShopOpen((v) => !v)}
                      aria-expanded={mobileShopOpen}
                      className="group flex w-full items-center justify-between border-b border-white/5 py-4 font-display text-3xl font-semibold uppercase tracking-wide text-white/85 transition-colors hover:text-gold-light"
                    >
                      Shop
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 text-white/25 transition-transform duration-300",
                          mobileShopOpen && "rotate-180",
                          "group-hover:text-gold-light"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileShopOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          {shopSubLinks.map((sub) => (
                            <li key={sub.label}>
                              <Link
                                href={sub.href}
                                className="flex items-center gap-2 py-3 pl-2 text-sm font-medium uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-gold-light"
                              >
                                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between border-b border-white/5 py-4 font-display text-3xl font-semibold uppercase tracking-wide text-white/85 transition-colors hover:text-gold-light"
                    >
                      {link.label}
                      <ChevronDown className="h-5 w-5 -rotate-90 text-white/25 transition-transform group-hover:text-gold-light" />
                    </Link>
                  </motion.div>
                )
              )}
              {isUnlocked && (
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * navLinks.length + 0.1, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href="/admin"
                    className="group flex items-center justify-between border-b border-gold/20 py-4 font-display text-3xl font-semibold uppercase tracking-wide text-gold-light"
                  >
                    Admin
                    <ChevronDown className="h-5 w-5 -rotate-90 text-gold/50" />
                  </Link>
                </motion.div>
              )}
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="px-8 pb-10 text-[10px] uppercase tracking-[0.4em] text-white/30"
            >
              La Sélection — Be Selected
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
