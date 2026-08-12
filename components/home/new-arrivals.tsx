"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product/product-grid";
import type { Product } from "@/types";

export function NewArrivals({ products }: { products: Product[] }) {
  return (
    <section className="py-16 sm:py-24 lg:py-32" aria-label="New arrivals">
      <Container>
        <SectionHeading
          kicker="Just dropped"
          title="New Arrivals"
          link={{ label: "View all", href: "/shop" }}
        />
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
