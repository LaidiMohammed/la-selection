import type { Metadata } from "next";
import { ProductListing } from "@/components/product/product-listing";
import { getSaleProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sale — Up to 40% Off",
  description: "End-of-season markdowns on boots, kits and training essentials.",
};

export default async function SalePage() {
  const products = await getSaleProducts();
  return (
    <ProductListing
      products={products}
      title="Sale"
      kicker="Up to 40% off"
      emptyMessage="The sale section is resting between seasons. New drops land soon."
    />
  );
}
