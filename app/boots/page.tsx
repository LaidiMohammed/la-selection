import type { Metadata } from "next";
import { ProductListing } from "@/components/product/product-listing";
import { getProductsByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Football Boots",
  description: "Elite football boots from Nike, Adidas, Puma and New Balance.",
};

export default async function BootsPage() {
  const products = await getProductsByCategory("boots");
  return (
    <ProductListing
      products={products}
      title="Boots"
      kicker="Engineered for speed"
      categories={["boots"]}
      activeCategory="boots"
    />
  );
}
