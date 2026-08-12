"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { Price } from "@/components/product/price";
import { GoldBadge, Badge } from "@/components/ui/badge";
import { useCart } from "@/components/providers/cart-provider";
import { discountPercent } from "@/lib/format";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onClickNavigate?: () => void;
}

/** Touch-only quick add — hover buttons are invisible on phones. */
function MobileQuickAdd({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const size = product.sizes[1] ?? product.sizes[0];

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      transition={{ type: "spring", stiffness: 500, damping: 24 }}
      onClick={() => {
        addItem(product, size, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
      aria-label={`Quick add ${product.name} — size ${size}`}
      className="absolute bottom-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ink-950 shadow-card sm:hidden"
    >
      {added ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
    </motion.button>
  );
}

export function ProductCard({ product, onClickNavigate }: ProductCardProps) {
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group flex h-full flex-col"
    >
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-ink-800">
        <Link
          href={`/product/${product.slug}`}
          onClick={onClickNavigate}
          className="absolute inset-0"
          aria-label={`${product.name} — ${product.brand}`}
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={product.images[0]}
              alt={`${product.brand} ${product.name}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            variants={{ rest: { opacity: 0.4 }, hover: { opacity: 0.9 } }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
          {product.isNew && <GoldBadge>New</GoldBadge>}
          {discount && !product.isNew && <Badge className="bg-red-500/90 text-white">−{discount}%</Badge>}
          {product.badge && !product.isNew && !discount && (
            <Badge className="bg-ink-950/70 text-gold-light">{product.badge}</Badge>
          )}
        </div>

        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink-950/60 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
          {product.brand}
        </span>

        <motion.div
          variants={{ rest: { y: 90, opacity: 0 }, hover: { y: 0, opacity: 1 } }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-3 bottom-3 z-10 hidden sm:block"
        >
          <AddToCartButton
            product={product}
            size={product.sizes[1] ?? product.sizes[0]}
            fullWidth
          />
        </motion.div>

        <MobileQuickAdd product={product} />
      </div>

      <div className="flex flex-1 flex-col gap-1 pt-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            onClick={onClickNavigate}
            className="min-w-0 transition-colors hover:text-gold-light"
          >
            <h3 className="truncate text-sm font-medium text-white sm:text-[15px]">
              {product.name}
            </h3>
          </Link>
          <motion.span
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 group-hover:inline-flex group-hover:border-gold/40 group-hover:text-gold-light sm:inline-flex"
            aria-hidden="true"
          >
            <Plus className="h-4 w-4" />
          </motion.span>
        </div>
        <p className="truncate text-[10px] uppercase tracking-[0.25em] text-white/35">
          {product.model}
        </p>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" className="mt-1" />
      </div>
    </motion.article>
  );
}
