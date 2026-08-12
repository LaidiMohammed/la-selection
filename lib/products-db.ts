import { supabase, isSupabaseConfigured, type ProductRow } from "@/lib/supabase/client";
import { serviceClient, isServiceConfigured } from "@/lib/supabase/server";
import {
  mapInputToProduct,
  readStore,
  writeStore,
  type ProductInput,
} from "@/lib/products-store";
import type { Product } from "@/types";

/**
 * Product store adapter — single switch between the two backends:
 *
 *   Supabase (production)  ←→  JSON file (local dev, zero setup)
 *
 * - Reads use the anon client (RLS allows public SELECT).
 * - Writes use the service role client (bypasses RLS; anon can never mutate).
 * - If only the anon keys are set (or none), everything falls back to the file,
 *   so `npm run dev` keeps working without any Supabase project.
 */

export function mapRow(row: ProductRow): Product {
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

function toRow(input: ProductInput): Omit<ProductRow, "id" | "slug"> {
  return {
    name: input.name,
    brand: input.brand,
    model: input.model,
    category: input.category,
    price: input.price,
    compare_at_price: input.compareAtPrice ?? null,
    is_new: input.isNew,
    is_featured: input.isFeatured,
    badge: input.badge ?? null,
    images: input.images,
    description: input.description,
    sizes: input.sizes,
    rating: input.rating,
    stock: input.stock,
  };
}

export async function dbGetAll(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data as ProductRow[]).map(mapRow);
  }
  return readStore();
}

export async function dbCreate(input: ProductInput, id: string, slug: string): Promise<Product> {
  if (isServiceConfigured && serviceClient) {
    const { data, error } = await serviceClient
      .from("products")
      .insert({ ...toRow(input), id, slug })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapRow(data as ProductRow);
  }

  const products = await readStore();
  const product = mapInputToProduct(input, id, slug);
  await writeStore([product, ...products]);
  return product;
}

export async function dbUpdate(id: string, input: ProductInput): Promise<Product> {
  if (isServiceConfigured && serviceClient) {
    const { data, error } = await serviceClient
      .from("products")
      .update(toRow(input))
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapRow(data as ProductRow);
  }

  const products = await readStore();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) throw new Error("Product not found.");
  const updated = { ...products[index], ...input };
  products[index] = updated;
  await writeStore(products);
  return updated;
}

export async function dbDelete(id: string): Promise<void> {
  if (isServiceConfigured && serviceClient) {
    const { error } = await serviceClient.from("products").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const products = await readStore();
  if (!products.some((p) => p.id === id)) throw new Error("Product not found.");
  await writeStore(products.filter((p) => p.id !== id));
}