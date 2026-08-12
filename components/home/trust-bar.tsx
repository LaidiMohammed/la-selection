"use client";

import { BadgeCheck, RotateCcw, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { trustItems } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  truck: Truck,
  shield: ShieldCheck,
  badge: BadgeCheck,
  rotate: RotateCcw,
};

export function TrustBar() {
  return (
    <section className="border-t border-white/5 bg-ink-950 py-12 sm:py-16" aria-label="Why shop with us">
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, i) => {
            const Icon = icons[item.icon] ?? Truck;
            return (
              <Reveal key={item.title} delay={i * 0.1} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-gold/5 text-gold-light transition-colors duration-300 hover:bg-gold/15">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/45">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
