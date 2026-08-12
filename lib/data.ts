import { dbGetAll } from "@/lib/products-db";
import type { Category, Product } from "@/types";

/**
 * Data access layer.
 * Every UI component reads products through this module only.
 * Reads route through lib/products-db (Supabase when configured, file otherwise).
 */

export async function getProducts(): Promise<Product[]> {
  return dbGetAll();
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const all = await dbGetAll();
  return all.find((p) => p.slug === slug);
}

export async function getProductsByCategory(category: Category): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.category === category);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.isNew).slice(0, limit);
}

export async function getSaleProducts(): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.isFeatured).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const all = await getProducts();
  return all
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(all.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, limit);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const all = await getProducts();
  return all.filter((p) =>
    [p.name, p.brand, p.model, p.category].join(" ").toLowerCase().includes(q)
  );
}