import type { Metadata } from "next";
import { ProductListing } from "@/components/product/product-listing";
import { getProducts } from "@/lib/data";
import type { Category } from "@/types";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "The full selection — boots, kits, training wear and accessories.",
};

interface ShopPageProps {
  searchParams: { category?: string };
}

const validCategories: Category[] = ["boots", "kits", "training", "accessories"];

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const products = await getProducts();
  const category = searchParams.category;
  const activeCategory = category && validCategories.includes(category as Category) ? category : null;

  return (
    <ProductListing
      products={products}
      title="The Selection"
      kicker="All products"
      categories={["boots", "kits", "training", "accessories"]}
      activeCategory={activeCategory}
    />
  );
}
