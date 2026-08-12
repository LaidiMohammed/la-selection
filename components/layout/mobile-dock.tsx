"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, Store } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { useSearch } from "@/components/providers/search-provider";
import { useMobileNav } from "@/components/providers/mobile-nav-provider";
import { cn } from "@/lib/utils";

const SHOP_PATHS = ["/shop", "/boots", "/kits", "/training", "/sale"];

const LABEL = "text-[9px] font-semibold uppercase tracking-[0.14em]";

export function MobileDock() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const { openSearch } = useSearch();
  const { buyBarActive } = useMobileNav();

  if (buyBarActive) return null;

  const itemClass = (active: boolean) =>
    cn(
      "flex h-full flex-1 items-center justify-center gap-1 rounded-xl transition-colors active:bg-white/5",
      active ? "text-gold-light" : "text-white/55"
    );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <nav
        aria-label="Mobile navigation"
        className="mx-3 mb-3 flex h-16 items-stretch gap-1 rounded-2xl border border-white/10 bg-ink-900/90 px-1 shadow-lift backdrop-blur-xl"
      >
        <Link href="/" className={itemClass(pathname === "/")} aria-label="Go to home">
          <Home className="h-5 w-5" aria-hidden="true" />
          <span className={LABEL}>Home</span>
        </Link>
        <Link
          href="/shop"
          className={itemClass(SHOP_PATHS.some((p) => pathname.startsWith(p)))}
          aria-label="Go to shop"
        >
          <Store className="h-5 w-5" aria-hidden="true" />
          <span className={LABEL}>Shop</span>
        </Link>
        <button type="button" onClick={openSearch} className={itemClass(false)} aria-label="Search products">
          <Search className="h-5 w-5" aria-hidden="true" />
          <span className={LABEL}>Search</span>
        </button>
        <button
          type="button"
          onClick={openCart}
          className={itemClass(pathname === "/cart")}
          aria-label={`Open cart, ${count} items`}
        >
          <span className="relative">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {count > 0 && (
              <span
                className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-ink-950"
                aria-hidden="true"
              >
                {count}
              </span>
            )}
          </span>
          <span className={LABEL}>Cart</span>
        </button>
      </nav>
    </div>
  );
}