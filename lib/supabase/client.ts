import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * Supabase-ready client.
 * Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 * in a local .env.local file to switch the store from mock data to live data.
 * Until then `supabase` is null and the app runs on mock data (see lib/data.ts).
 */
export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export const isSupabaseConfigured = Boolean(supabase);

/**
 * Database row types matching the `products` table we expect in Supabase.
 * Kept in sync with the Product interface in types/index.ts.
 */
export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  category: "boots" | "kits" | "training" | "accessories";
  price: number;
  compare_at_price: number | null;
  is_new: boolean | null;
  is_featured: boolean | null;
  badge: string | null;
  images: string[];
  description: string;
  sizes: string[];
  rating: number;
  stock: number;
}

export interface Database {
  public: {
    Tables: {
      products: {
        Row: ProductRow;
        Insert: Partial<ProductRow>;
        Update: Partial<ProductRow>;
      };
    };
  };
}
