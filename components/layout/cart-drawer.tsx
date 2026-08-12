"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/components/providers/cart-provider";
import { useLockBodyScroll } from "@/components/hooks/use-lock-body-scroll";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/format";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, count } = useCart();

  useLockBodyScroll(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          onClick={closeCart}
          aria-hidden="true"
        />
      )}
      {isOpen && (
        <motion.aside
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 34 }}
          className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col border-l border-white/10 bg-ink-900 shadow-lift"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6 sm:py-5">
            <h2 className="font-display text-xl font-semibold uppercase tracking-[0.15em] text-white">
              Your Selection
              <span className="ml-2 text-sm font-normal normal-case tracking-normal text-white/40">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </h2>
            <button
              type="button"
              onClick={closeCart}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                <ShoppingBag className="h-7 w-7 text-white/40" />
              </span>
              <p className="font-display text-lg uppercase tracking-[0.2em] text-white/80">
                Your cart is empty
              </p>
              <p className="text-sm text-white/40">
                The selection awaits. Add your first pair.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light"
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-white/5 overflow-y-auto px-5 sm:px-6">
                {items.map((item) => (
                  <motion.li
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    className="flex gap-4 py-5"
                  >
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={closeCart}
                      className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ink-800"
                    >
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                            {item.product.brand}
                          </p>
                          <p className="truncate text-sm font-medium text-white">
                            {item.product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-white/45">Size {item.size}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/5 hover:text-red-400"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-white/10">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity - 1)
                            }
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:text-white"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm text-white" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity + 1)
                            }
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:text-white"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-white">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>

              <div
                className="border-t border-white/10 px-5 py-4 sm:px-6 sm:py-5"
                style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
              >
                <div className="mb-1 flex items-center justify-between text-sm text-white/60">
                  <span>Subtotal</span>
                  <span className="text-base font-semibold text-white">{formatPrice(subtotal)}</span>
                </div>
                <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-white/35">
                  Free shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}
                </p>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light active:scale-[0.98]"
                >
                  Checkout <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-3 w-full py-1 text-center text-xs uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-white"
                >
                  Continue shopping
                </button>
              </div>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
