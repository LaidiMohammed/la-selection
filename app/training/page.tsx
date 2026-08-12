import type { Metadata } from "next";
import { ProductListing } from "@/components/product/product-listing";
import { getProductsByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Training Gear",
  description: "Training wear and balls built for the grind.",
};

export default async function TrainingPage() {
  const products = await getProductsByCategory("training");
  return (
    <ProductListing
      products={products}
      title="Training"
      kicker="Built for the grind"
      categories={["training"]}
      activeCategory="training"
    />
  );
}
