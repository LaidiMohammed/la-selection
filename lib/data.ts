import { readStore } from "@/lib/products-store";
import type { Category, Product } from "@/types";
import { supabase, isSupabaseConfigured, type ProductRow } from "@/lib/supabase/client";

/**
 * Data access layer.
 * Every UI component reads products through this module only.
 * SUPABASE-READY: add the env vars and uncomment the query branches —
 * row mapping is already defined below (ProductRow -> Product).
 */

function mapRow(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    model: row.model,
    category: row.category,
    price: row.price,
    compareAtPrice: row.compare_at_price ?? undefined,
    isNew: row.is_new ?? false,
    isFeatured: row.is_featured ?? false,
    badge: row.badge ?? undefined,
    images: row.images,
    description: row.description,
    sizes: row.sizes,
    rating: row.rating,
    stock: row.stock,
  };
}

export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    // const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    // if (error) throw error;
    // return (data as ProductRow[]).map(mapRow);
  }
  return readStore();
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (isSupabaseConfigured && supabase) {
    // const { data, error } = await supabase.from("products").select("*").eq("slug", slug).single();
    // if (error || !data) return undefined;
    // return mapRow(data as ProductRow);
  }
  const all = await readStore();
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