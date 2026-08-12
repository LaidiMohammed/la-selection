"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  product: Product;
  size?: string;
  quantity?: number;
  className?: string;
  onAdded?: () => void;
  fullWidth?: boolean;
}

export function AddToCartButton({
  product,
  size,
  quantity = 1,
  className,
  onAdded,
  fullWidth = false,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const hasSize = Boolean(size);

  return (
    <motion.button
      type="button"
      whileHover={{ scale: hasSize ? 1.03 : 1 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 500, damping: 24 }}
      disabled={!hasSize}
      onClick={() => {
        if (!hasSize) return;
        addItem(product, size as string, quantity);
        onAdded?.();
      }}
      aria-label={
        hasSize
          ? `Add ${product.name} size ${size} to cart`
          : `Select a size to add ${product.name} to cart`
      }
      aria-disabled={!hasSize}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.25em] transition-colors duration-300",
        hasSize
          ? "bg-white text-ink-950 hover:bg-gold-light"
          : "cursor-not-allowed bg-white/10 text-white/40",
        fullWidth && "w-full",
        className
      )}
    >
      <Check className="h-4 w-4" aria-hidden="true" />
      {hasSize ? "Add to Cart" : "Select a Size"}
    </motion.button>
  );
}
