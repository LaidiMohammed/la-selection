export type Category = "boots" | "kits" | "training" | "accessories";

export type ProductCategory = Category | "sale";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  badge?: string;
  images: string[];
  description: string;
  sizes: string[];
  rating: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export interface SiteLink {
  label: string;
  href: string;
}

export interface CategoryCard {
  title: string;
  href: string;
  image: string;
  tagline: string;
}

export interface TrustItem {
  title: string;
  description: string;
  icon: string;
}
