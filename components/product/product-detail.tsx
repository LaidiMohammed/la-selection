"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Minus, Plus, RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { Price } from "@/components/product/price";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/container";
import { useMobileNav } from "@/components/providers/mobile-nav-provider";
import { cn } from "@/lib/utils";
import { discountPercent, FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/format";
import type { Product } from "@/types";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
          {title}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 text-white/40 transition-transform duration-300", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {open && <p className="pb-4 text-sm leading-relaxed text-white/50">{children}</p>}
    </div>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { buyBarActive, setBuyBarActive } = useMobileNav();
  const buyRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = buyRowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBuyBarActive(!entry.isIntersecting),
      { rootMargin: "0px 0px -22% 0px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [setBuyBarActive]);

  const discount = discountPercent(product.price, product.compareAtPrice);

  const ratingStars = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5",
            i < Math.round(product.rating) ? "fill-gold text-gold" : "text-white/20"
          )}
          aria-hidden="true"
        />
      )),
    [product.rating]
  );

  return (
    <Container className="py-16 sm:py-24 lg:py-32">
      <nav aria-label="Breadcrumb" className="mb-10 text-[11px] uppercase tracking-[0.25em] text-white/35">
        <Link href="/" className="transition-colors hover:text-white">
          Home
        </Link>
        <span className="mx-2 text-white/20">/</span>
        <Link href={`/${product.category}`} className="capitalize transition-colors hover:text-white">
          {product.category}
        </Link>
        <span className="mx-2 text-white/20">/</span>
        <span className="text-white/60">{product.model}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal y={16}>
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            <div className="flex gap-3 sm:flex-col">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border transition-all duration-300",
                    activeImage === i
                      ? "border-gold-light"
                      : "border-white/10 opacity-60 hover:opacity-100"
                  )}
                  aria-label={`View image ${i + 1}`}
                  aria-pressed={activeImage === i}
                >
                  <Image src={img} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="relative flex-1 overflow-hidden rounded-3xl bg-ink-800">
              <div className="relative aspect-square">
                <Image
                  src={product.images[activeImage]}
                  alt={`${product.brand} ${product.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute left-4 top-4 flex gap-2">
                {product.isNew && (
                  <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-950">
                    New
                  </span>
                )}
                {discount && (
                  <span className="rounded-full bg-red-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                    −{discount}%
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal y={16} delay={0.1}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/40">
            {product.brand}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-white/45">{product.model}</p>

          <div className="mt-4 flex items-center gap-2" aria-label={`Rated ${product.rating} out of 5`}>
            <span className="flex gap-0.5">{ratingStars}</span>
            <span className="text-xs text-white/40">{product.rating.toFixed(1)}</span>
          </div>

          <div className="mt-6">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} size="md" />
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/30">
              Free shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}
            </p>
          </div>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/60">
            {product.description}
          </p>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
                Select Size
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                {product.stock} in stock
              </span>
            </div>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => {
                    setSize(s);
                    setAdded(false);
                  }}
                  className={cn(
                    "h-11 min-w-[3.5rem] rounded-xl border px-3 text-sm font-medium transition-all duration-200",
                    size === s
                      ? "border-gold-light bg-gold/10 text-gold-light"
                      : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {!size && (
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-gold/80">
                Please select a size
              </p>
            )}
          </div>

          <div ref={buyRowRef} className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex h-12 items-center rounded-full border border-white/15">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-full w-10 items-center justify-center text-white/70 hover:text-white"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-medium text-white" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                className="inline-flex h-full w-10 items-center justify-center text-white/70 hover:text-white"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="min-w-[180px] flex-1 sm:max-w-[260px]">
              <AddToCartButton
                product={product}
                size={size ?? undefined}
                quantity={quantity}
                fullWidth
                onAdded={() => {
                  setAdded(true);
                  setTimeout(() => setAdded(false), 2500);
                }}
              />
            </div>
          </div>

          <motion.div
            initial={false}
            animate={added ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-light"
            aria-live="polite"
          >
            <Check className="h-4 w-4" /> Added to your selection — checkout in cart
          </motion.div>

          <div className="mt-10 space-y-1 rounded-3xl border border-white/10 p-5">
            <div className="flex items-center gap-3 text-sm text-white/60">
              <Truck className="h-4 w-4 text-gold-light" /> Free express shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}
            </div>
            <div className="flex items-center gap-3 text-sm text-white/60">
              <RotateCcw className="h-4 w-4 text-gold-light" /> 30-day free returns
            </div>
            <div className="flex items-center gap-3 text-sm text-white/60">
              <ShieldCheck className="h-4 w-4 text-gold-light" /> 100% authentic, guaranteed
            </div>
          </div>

          <div className="mt-6 border-t border-white/10">
            <Accordion title="Details & Care">Unisex fit · Made with recycled materials · Store away from direct sunlight · Wipe clean with a soft damp cloth.</Accordion>
            <Accordion title="Shipping & Delivery">
              Orders ship within 24h from our Constantine store. Standard delivery 2–5 business days —
              free on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}. Cash on delivery available.
            </Accordion>
            <Accordion title="Returns">
              Changed your mind? Return any unused product within 30 days for a full refund.
              Prepaid return label included with every order.
            </Accordion>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {buyBarActive && (
          <motion.div
            initial={{ y: 96, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 96, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-900/95 backdrop-blur-xl lg:hidden"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
            role="region"
            aria-label="Add to cart"
          >
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] uppercase tracking-[0.25em] text-white/40">
                  {product.brand} — {product.name}
                </p>
                <div className="mt-0.5 flex items-baseline justify-between gap-2">
                  <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-white/45">
                    {size ? `Size ${size}` : "Select size"}
                  </span>
                </div>
              </div>
              <AddToCartButton
                product={product}
                size={size ?? undefined}
                quantity={quantity}
                className="h-12 shrink-0 px-7"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  );
}
