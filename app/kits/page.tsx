import type { Metadata } from "next";
import { ProductListing } from "@/components/product/product-listing";
import { getProductsByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Match Kits",
  description: "Official match kits from the biggest clubs in the world.",
};

export default async function KitsPage() {
  const products = await getProductsByCategory("kits");
  return (
    <ProductListing
      products={products}
      title="Kits"
      kicker="Wear the badge"
      categories={["kits"]}
      activeCategory="kits"
    />
  );
}
