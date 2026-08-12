"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const leagues = [
  { name: "Premier League", country: "England", src: "/images/stadium-premier.jpg", href: "/shop" },
  { name: "La Liga", country: "Spain", src: "/images/stadium-laliga.jpg", href: "/shop" },
  { name: "Ligue 1", country: "France", src: "/images/stadium-ligue1.jpg", href: "/shop" },
  {
    name: "Ligue 1 Mobilis",
    country: "Algeria",
    src: "/images/stadium-mobilis.jpg",
    href: "/shop?category=accessories",
  },
];

export function Leagues() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32" aria-label="Featured leagues">
      <Container>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
              The Leagues
            </p>
            <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-5xl">
              Where the Best Play
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-gold-light"
          >
            Shop the game
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {leagues.map((league, i) => (
            <Reveal key={league.name} delay={i * 0.08}>
              <motion.div whileHover="hover" initial="rest" animate="rest" className="group">
                <Link
                  href={league.href}
                  className="relative block aspect-[4/5] overflow-hidden rounded-3xl bg-ink-800"
                >
                  <motion.img
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    src={league.src}
                    alt={`${league.name} — ${league.country}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <motion.div
                    variants={{ rest: { opacity: 0.25 }, hover: { opacity: 0.75 } }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                    <div>
                      <p className="mb-1 text-[10px] uppercase tracking-[0.35em] text-gold-light">
                        {league.country}
                      </p>
                      <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white sm:text-2xl">
                        {league.name}
                      </h3>
                    </div>
                    <motion.span
                      variants={{ rest: { x: -10, opacity: 0 }, hover: { x: 0, opacity: 1 } }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="mb-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink-950"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </div>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
