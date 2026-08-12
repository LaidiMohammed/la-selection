import { Hero } from "@/components/home/hero";
import { Leagues } from "@/components/home/leagues";
import { Stars } from "@/components/home/stars";
import { CategoryCards } from "@/components/home/category-cards";
import { NewArrivals } from "@/components/home/new-arrivals";
import { PromoBanner } from "@/components/home/promo-banner";
import { TrustBar } from "@/components/home/trust-bar";
import { getNewArrivals } from "@/lib/data";

export default async function HomePage() {
  const [newArrivals] = await Promise.all([getNewArrivals(8)]);

  return (
    <>
      <Hero />
      <Leagues />
      <Stars />
      <CategoryCards />
      <NewArrivals products={newArrivals} />
      <PromoBanner />
      <TrustBar />
    </>
  );
}
