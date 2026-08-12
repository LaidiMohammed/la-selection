"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product/product-grid";
import type { Product } from "@/types";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section className="pb-24 sm:pb-32" aria-label="You may also like">
      <Container>
        <SectionHeading
          kicker="Complete the kit"
          title="You May Also Like"
          link={{ label: "View all", href: "/shop" }}
        />
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
