"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { useCart } from "@/components/providers/cart-provider";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/format";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 800;
  const total = subtotal + shipping;

  return (
    <Container className="py-16 sm:py-24 lg:py-32">
      <Reveal className="mb-12">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-6xl">
          Your Cart
        </h1>
        <p className="mt-2 text-sm text-white/45">
          {items.length === 0
            ? "Your selection is empty"
            : `${items.length} ${items.length === 1 ? "product" : "products"} in your selection`}
        </p>
      </Reveal>

      {items.length === 0 ? (
        <Reveal delay={0.1} className="flex flex-col items-center gap-6 py-16 text-center">
          <p className="max-w-sm text-sm leading-relaxed text-white/45">
            Nothing here yet. The pitch is waiting — start your selection.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light"
          >
            Shop Now <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            {items.map((item, i) => (
              <motion.div
                key={`${item.product.id}-${item.size}`}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-5 rounded-3xl border border-white/10 bg-ink-900/60 p-4 sm:p-5"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-ink-800"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                        {item.product.brand}
                      </p>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="text-base font-medium text-white transition-colors hover:text-gold-light"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-white/45">Size {item.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id, item.size)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/5 hover:text-red-400"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                    <div className="flex items-center rounded-full border border-white/10">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:text-white"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm text-white" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:text-white"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-base font-semibold text-white">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            <Reveal className="flex justify-between pt-2">
              <button
                type="button"
                onClick={clearCart}
                className="text-[11px] uppercase tracking-[0.25em] text-white/35 transition-colors hover:text-red-400"
              >
                Clear cart
              </button>
              <Link
                href="/shop"
                className="text-[11px] uppercase tracking-[0.25em] text-white/45 transition-colors hover:text-gold-light"
              >
                Continue shopping
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="sticky top-28 rounded-3xl border border-white/10 bg-ink-900/60 p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold uppercase tracking-[0.2em] text-white">
                Order Summary
              </h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-white/60">
                  <dt>Subtotal</dt>
                  <dd className="text-white">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-white/60">
                  <dt>Shipping</dt>
                  <dd className={shipping === 0 ? "text-gold-light" : "text-white"}>
                    {shipping === 0 ? "Free" : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-4 text-base">
                  <dt className="font-medium text-white">Total</dt>
                  <dd className="font-semibold text-white">{formatPrice(total)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => alert("Checkout connects with Supabase / Stripe in the next phase.")}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-all hover:bg-gold-light active:scale-[0.98]"
              >
                Checkout <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/35">
                <ShieldCheck className="h-4 w-4 text-gold-light" /> Secure checkout
              </p>
            </div>
          </Reveal>
        </div>
      )}
    </Container>
  );
}
