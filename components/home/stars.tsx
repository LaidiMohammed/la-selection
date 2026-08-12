"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const stars = [
  { name: "Lionel Messi", tag: "Argentina · La Liga legend", src: "/images/player-messi.jpg" },
  { name: "Kylian Mbappé", tag: "France · Ligue 1 legend", src: "/images/player-mbappe.jpg" },
  { name: "Erling Haaland", tag: "Norway · Premier League star", src: "/images/player-haaland.jpg" },
  { name: "Riyad Mahrez", tag: "Algeria · Our local star", src: "/images/player-mahrez.jpg" },
];

export function Stars() {
  return (
    <section className="border-t border-white/10 py-24 sm:py-32" aria-label="Star players">
      <Container>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
              The Stars
            </p>
            <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-5xl">
              Worn by the Best
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-gold-light"
          >
            Find your level
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {stars.map((star, i) => (
            <Reveal key={star.name} delay={i * 0.08}>
              <motion.div whileHover="hover" initial="rest" animate="rest" className="group">
                <Link
                  href="/shop"
                  className="relative block aspect-[4/5] overflow-hidden rounded-3xl bg-ink-800"
                >
                  <motion.img
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    src={star.src}
                    alt={`${star.name} — ${star.tag}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <motion.div
                    variants={{ rest: { opacity: 0.25 }, hover: { opacity: 0.7 } }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                    <div>
                      <p className="mb-1 text-[10px] uppercase tracking-[0.35em] text-gold-light">
                        {star.tag}
                      </p>
                      <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
                        {star.name}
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
