"use client";

import { useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { Container } from "@/components/ui/container";
import type { Product, SortOption } from "@/types";
import { cn } from "@/lib/utils";

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
};

interface ProductListingProps {
  products: Product[];
  title: string;
  kicker?: string;
  categories?: string[];
  activeCategory?: string | null;
  emptyMessage?: string;
}

export function ProductListing({
  products,
  title,
  kicker,
  categories,
  activeCategory: initialCategory,
  emptyMessage = "Nothing in this category right now — check back soon.",
}: ProductListingProps) {
  const [category, setCategory] = useState<string | null>(initialCategory ?? null);
  const [sort, setSort] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let list = category ? products.filter((p) => p.category === category) : [...products];
    switch (sort) {
      case "price-asc":
        list = list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list = list.sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
        break;
      default:
        list = list.sort(
          (a, b) =>
            Number(b.isFeatured ?? false) - Number(a.isFeatured ?? false) ||
            Number(b.isNew ?? false) - Number(a.isNew ?? false)
        );
    }
    return list;
  }, [products, category, sort]);

  const count = filtered.length;

  return (
    <section className="py-16 sm:py-24 lg:py-32">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            {kicker && (
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
                {kicker}
              </p>
            )}
            <h1 className="font-display text-4xl font-semibold uppercase tracking-wide text-white sm:text-6xl">
              {title}
            </h1>
          </div>
          <p className="text-sm text-white/40" aria-live="polite">
            {count} {count === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
          {categories && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCategory(null)}
                className={cn(
                  "rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-all",
                  category === null
                    ? "bg-white text-ink-950"
                    : "border border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                )}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    "rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-all",
                    category === c
                      ? "bg-white text-ink-950"
                      : "border border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-11 appearance-none rounded-full border border-white/15 bg-ink-950 pl-11 pr-10 text-xs font-medium uppercase tracking-[0.15em] text-white/80 outline-none transition-colors focus:border-gold/50"
            >
              {(Object.keys(sortLabels) as SortOption[]).map((key) => (
                <option key={key} value={key}>
                  {sortLabels[key]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          </div>
        </div>

        {count === 0 ? (
          <p className="py-20 text-center text-sm uppercase tracking-[0.3em] text-white/35">
            {emptyMessage}
          </p>
        ) : (
          <ProductGrid products={filtered} />
        )}
      </Container>
    </section>
  );
}
