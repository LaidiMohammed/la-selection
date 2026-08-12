import { promises as fs } from "fs";
import path from "path";
import type { Category, Product } from "@/types";

/**
 * File-backed product store (single source of truth: data/products.json).
 * SUPABASE-READY: when you switch the store to Supabase, replace the
 * readStore/writeStore bodies with supabase queries — the API routes and
 * admin UI stay unchanged.
 */

const STORE_PATH = path.join(process.cwd(), "data", "products.json");

export async function readStore(): Promise<Product[]> {
  const raw = await fs.readFile(STORE_PATH, "utf8");
  return JSON.parse(raw) as Product[];
}

export async function writeStore(products: Product[]): Promise<void> {
  await fs.writeFile(STORE_PATH, JSON.stringify(products, null, 2), "utf8");
}

const CATEGORIES: Category[] = ["boots", "kits", "training", "accessories"];

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function uniqueSlug(base: string, existing: string[]): string {
  const candidate = slugify(base) || "product";
  let slug = candidate;
  let i = 2;
  while (existing.includes(slug)) {
    slug = `${candidate}-${i}`;
    i += 1;
  }
  return slug;
}

function toNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return null;
}

function toStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((v) => String(v).trim())
      .filter((v) => v !== "")
      .map((v) => v.replace(/,$/, ""));
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((v) => v.trim())
      .filter((v) => v !== "");
  }
  return [];
}

export interface ProductInput {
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
  rating: number;
  stock: number;
}

export type ValidationResult =
  | { ok: true; data: ProductInput }
  | { ok: false; errors: string[] };

export function validateProduct(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, errors: ["Body must be a JSON object."] };
  }
  const b = body as Record<string, unknown>;
  const errors: string[] = [];

  const name = typeof b.name === "string" ? b.name.trim() : "";
  const brand = typeof b.brand === "string" ? b.brand.trim() : "";
  const model = typeof b.model === "string" ? b.model.trim() : "";
  const description = typeof b.description === "string" ? b.description.trim() : "";

  if (!name) errors.push("Name is required.");
  if (!brand) errors.push("Brand is required.");
  if (!model) errors.push("Model is required.");

  const category = String(b.category ?? "") as Category;
  if (!CATEGORIES.includes(category)) {
    errors.push(`Category must be one of: ${CATEGORIES.join(", ")}.`);
  }

  const price = toNumber(b.price);
  if (price === null || price <= 0) errors.push("Price must be a positive number.");

  const compareAtValue = toNumber(b.compareAtPrice);
  if (b.compareAtPrice !== undefined && b.compareAtPrice !== null && b.compareAtPrice !== "") {
    if (compareAtValue === null || compareAtValue <= 0) {
      errors.push("Compare-at price must be a positive number.");
    }
  }

  const stock = toNumber(b.stock);
  if (stock === null || stock < 0) errors.push("Stock must be a non-negative number.");

  const rating = toNumber(b.rating);
  if (rating !== null && (rating < 0 || rating > 5)) {
    errors.push("Rating must be between 0 and 5.");
  }

  const images = toStringList(b.images);
  if (images.length === 0) errors.push("At least one image URL is required.");

  const sizes = toStringList(b.sizes);
  if (sizes.length === 0) errors.push("At least one size is required.");

  if (errors.length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      brand,
      model,
      category,
      price: price as number,
      compareAtPrice: compareAtValue ?? undefined,
      isNew: Boolean(b.isNew),
      isFeatured: Boolean(b.isFeatured),
      badge: typeof b.badge === "string" && b.badge.trim() ? b.badge.trim() : undefined,
      images,
      description,
      sizes,
      rating: rating ?? 4.5,
      stock: stock as number,
    },
  };
}

/**
 * SUPABASE-READY: swap README-style comment for:
 *   const { data } = await supabase.from("products").insert({ ... }).select().single();
 *   const { error } = await supabase.from("products").delete().eq("id", id);
 *   const { data } = await supabase.from("products").update({ ... }).eq("id", id).select().single();
 */
export function mapInputToProduct(input: ProductInput, id: string, slug: string): Product {
  return { id, slug, ...input };
}