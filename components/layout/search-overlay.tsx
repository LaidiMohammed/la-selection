"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useSearch } from "@/components/providers/search-provider";
import { useLockBodyScroll } from "@/components/hooks/use-lock-body-scroll";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

let productCache: Product[] | null = null;

async function fetchAllProducts(): Promise<Product[]> {
  if (productCache) return productCache;
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error("Failed to load products.");
  const data = (await res.json()) as Product[];
  productCache = data;
  return data;
}

function filterProducts(all: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return all.filter((p) =>
    [p.name, p.brand, p.model, p.category].join(" ").toLowerCase().includes(q)
  );
}

export function SearchOverlay() {
  const { isOpen, closeSearch } = useSearch();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setResults([]);
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const all = await fetchAllProducts();
        setResults(filterProducts(all, query));
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(t);
  }, [query, isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeSearch]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink-950/95 backdrop-blur-2xl"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="mx-auto w-full max-w-4xl px-5 pt-20 sm:pt-28">
            <div className="relative">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search boots, kits, balls…"
                className="w-full rounded-2xl border border-white/10 bg-ink-900 py-5 pl-14 pr-14 text-lg text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
                aria-label="Search products"
              />
              <button
                type="button"
                onClick={closeSearch}
                className="absolute right-4 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 min-h-[40vh] overflow-y-auto pb-20">
              {loading && (
                <p className="py-10 text-center text-sm uppercase tracking-[0.3em] text-white/40">
                  Searching…
                </p>
              )}
              {!loading && query.trim() && results.length === 0 && (
                <p className="py-10 text-center text-sm uppercase tracking-[0.3em] text-white/40">
                  No results for “{query}”
                </p>
              )}
              {!query.trim() && !loading && (
                <p className="py-10 text-center text-[11px] uppercase tracking-[0.4em] text-white/30">
                  Type to search the selection
                </p>
              )}
              {results.length > 0 && (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                  {results.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      <ProductCard product={product} onClickNavigate={closeSearch} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
