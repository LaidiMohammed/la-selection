"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/ui/marquee";

const floatingItems = [
  { src: "/images/boots-predator.jpg", label: "Adidas Predator Elite", className: "animate-float pointer-events-none top-10 left-[3%] w-32 sm:w-52 lg:top-6 lg:left-[4%] lg:w-64" },
  { src: "/images/kit-barca.jpg", label: "Barcelona 25/26 Kit", className: "animate-floatSlow pointer-events-none bottom-16 right-[3%] w-28 sm:w-56 lg:bottom-10 lg:right-[5%] lg:w-72" },
  { src: "/images/boots-mercurial.jpg", label: "Nike Mercurial Vapor 16", className: "animate-floatSlow pointer-events-none top-1/3 right-[28%] hidden w-40 lg:block xl:w-52" },
];

export function PromoBanner() {
  return (
    <section aria-label="Sale promotion" className="relative overflow-hidden border-y border-white/10 bg-ink-900/70">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative h-[70vh] min-h-[480px] sm:h-[72vh]">
        {floatingItems.map((item) => (
          <div key={item.src} className={item.className} aria-hidden="true">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-card">
              <div className="relative aspect-[3/4]">
                <Image src={item.src} alt="" fill sizes="280px" className="object-cover" />
              </div>
              <p className="bg-ink-950/90 px-3 py-2 text-[9px] uppercase tracking-[0.25em] text-white/60 backdrop-blur">
                {item.label}
              </p>
            </div>
          </div>
        ))}

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.5em] text-gold-light">
              Limited time
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-shadow-hero font-display text-[14vw] font-bold uppercase leading-none tracking-tight text-white sm:text-8xl lg:text-9xl">
              Up to <span className="text-gold-light">40%</span> Off
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-md text-sm text-white/55 sm:text-base">
              End-of-season markdowns on boots, kits and training essentials. The selection is
              closing — once it&apos;s gone, it&apos;s gone.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button href="/sale" size="lg" className="mt-2">
              Shop Sale
            </Button>
          </Reveal>
        </div>
      </div>

      <Marquee
        items={["Be Selected", "Up to 40% Off", "Free Shipping Over 15 000 DA", "Authentic Brands Only", "La Sélection"]}
        className="border-t border-white/10 bg-ink-950/80"
      />
    </section>
  );
}
