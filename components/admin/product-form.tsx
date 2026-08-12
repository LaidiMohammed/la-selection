"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Package, Plus, X } from "lucide-react";
import { useLockBodyScroll } from "@/components/hooks/use-lock-body-scroll";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/types";

export interface ProductFormValues {
  name: string;
  brand: string;
  model: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  isNew: boolean;
  isFeatured: boolean;
  badge?: string;
  images: string[];
  description: string;
  sizes: string[];
  stock: number;
}

const CATEGORIES: Category[] = ["boots", "kits", "training", "accessories"];

interface ProductFormProps {
  open: boolean;
  product: Product | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (values: ProductFormValues) => void;
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
        {label}
      </span>
      <input
        {...props}
        className={cn(
          "h-10 w-full rounded-xl border border-white/10 bg-ink-950/80 px-3.5 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-gold/50",
          props.className
        )}
      />
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink-950/80 px-3.5 py-2.5"
    >
      <span className="text-xs font-medium text-white/70">{label}</span>
      <span
        className={cn(
          "relative h-5 w-9 rounded-full transition-colors",
          checked ? "bg-gold-light" : "bg-white/15"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all",
            checked ? "left-[18px]" : "left-0.5"
          )}
        />
      </span>
    </button>
  );
}

function toValues(product: Product | null): ProductFormValues {
  if (!product) {
    return {
      name: "",
      brand: "",
      model: "",
      category: "boots",
      price: 0,
      compareAtPrice: undefined,
      isNew: true,
      isFeatured: false,
      badge: "",
      images: [],
      description: "",
      sizes: [],
      stock: 0,
    };
  }
  return {
    name: product.name,
    brand: product.brand,
    model: product.model,
    category: product.category,
    price: product.price,
    compareAtPrice: product.compareAtPrice,
    isNew: product.isNew ?? false,
    isFeatured: product.isFeatured ?? false,
    badge: product.badge ?? "",
    images: product.images,
    description: product.description,
    sizes: product.sizes,
    stock: product.stock,
  };
}

export function ProductForm({ open, product, saving, onClose, onSubmit }: ProductFormProps) {
  const [v, setV] = useState<ProductFormValues>(() => toValues(product));
  const [sizesText, setSizesText] = useState("");
  const [imagesText, setImagesText] = useState("");
  const [error, setError] = useState("");

  useLockBodyScroll(open);

  useEffect(() => {
    if (open) {
      const values = toValues(product);
      setV(values);
      setSizesText(values.sizes.join(", "));
      setImagesText(values.images.join(", "));
      setError("");
    }
  }, [open, product]);

  const set = <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) =>
    setV((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!v.name.trim() || !v.brand.trim() || !v.model.trim()) {
      setError("Name, brand and model are required.");
      return;
    }
    if (!v.price || v.price <= 0) {
      setError("Price must be a positive number.");
      return;
    }
    if (v.compareAtPrice !== undefined && (v.compareAtPrice as number) <= 0) {
      setError("Compare-at price must be a positive number.");
      return;
    }
    if (v.stock < 0 || Number.isNaN(v.stock)) {
      setError("Stock must be a non-negative number.");
      return;
    }
    if (v.images.length === 0) {
      setError("At least one image URL is required.");
      return;
    }
    if (v.sizes.length === 0) {
      setError("At least one size is required.");
      return;
    }
    setError("");
    onSubmit(v);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink-950/85 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={product ? "Edit product" : "Add product"}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto w-full max-w-2xl"
          >
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 p-6 shadow-lift sm:p-8"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold-light">
                <Package className="h-6 w-6" />
              </div>

              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
                {product ? "Edit Product" : "Add Product"}
              </h2>
              <p className="mt-1 text-sm text-white/45">
                {product ? product.name : "Create a new item — sneakers, kits, training gear…"}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <Input
                  label="Name"
                  value={v.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Mercurial Vapor 16 Elite"
                  required
                />
                <Input
                  label="Brand"
                  value={v.brand}
                  onChange={(e) => set("brand", e.target.value)}
                  placeholder="Nike"
                  required
                />
                <Input
                  label="Model"
                  value={v.model}
                  onChange={(e) => set("model", e.target.value)}
                  placeholder="Mercurial Vapor 16 Elite FG"
                  required
                />
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                    Category
                  </span>
                  <select
                    value={v.category}
                    onChange={(e) => set("category", e.target.value as Category)}
                    className="h-10 w-full rounded-xl border border-white/10 bg-ink-950/80 px-3.5 text-sm text-white outline-none transition-colors focus:border-gold/50"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c.charAt(0).toUpperCase() + c.slice(1)}
                      </option>
                    ))}
                  </select>
                </label>
                <Input
                  label="Price (DA)"
                  type="number"
                  min={1}
                  value={v.price || ""}
                  onChange={(e) => set("price", Number(e.target.value))}
                  placeholder="45000"
                  required
                />
                <Input
                  label="Compare-at price (DA, optional)"
                  type="number"
                  min={1}
                  value={v.compareAtPrice ?? ""}
                  onChange={(e) =>
                    set(
                      "compareAtPrice",
                      e.target.value === "" ? undefined : Number(e.target.value)
                    )
                  }
                  placeholder="50000"
                />
                <Input
                  label="Stock"
                  type="number"
                  min={0}
                  value={v.stock}
                  onChange={(e) => set("stock", Number(e.target.value))}
                  required
                />
                <Input
                  label="Badge (optional)"
                  value={v.badge ?? ""}
                  onChange={(e) => set("badge", e.target.value)}
                  placeholder="NEW"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <Toggle
                  label="Mark as new"
                  checked={v.isNew}
                  onChange={(val) => set("isNew", val)}
                />
                <Toggle
                  label="Featured"
                  checked={v.isFeatured}
                  onChange={(val) => set("isFeatured", val)}
                />
              </div>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Sizes (comma-separated)
                </span>
                <input
                  value={sizesText}
                  onChange={(e) => {
                    setSizesText(e.target.value);
                    set(
                      "sizes",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    );
                  }}
                  placeholder="EU 40, EU 41, EU 42"
                  className="h-10 w-full rounded-xl border border-white/10 bg-ink-950/80 px-3.5 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-gold/50"
                  required
                />
              </label>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Image URLs (comma-separated, first is main)
                </span>
                <input
                  value={imagesText}
                  onChange={(e) => {
                    setImagesText(e.target.value);
                    set(
                      "images",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    );
                  }}
                  placeholder="/images/boots-mercurial.jpg, /images/category-boots.jpg"
                  className="h-10 w-full rounded-xl border border-white/10 bg-ink-950/80 px-3.5 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-gold/50"
                  required
                />
              </label>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Description
                </span>
                <textarea
                  value={v.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Sell it — materials, fit, who it's made for…"
                  rows={4}
                  className="w-full resize-none rounded-xl border border-white/10 bg-ink-950/80 p-3.5 text-sm leading-relaxed text-white placeholder-white/25 outline-none transition-colors focus:border-gold/50"
                />
              </label>

              {error && (
                <p className="mt-4 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-xs text-red-300" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> {product ? "Save changes" : "Add product"}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-12 rounded-full border border-white/15 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}