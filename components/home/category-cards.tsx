"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { categories } from "@/data/site";
import { cn } from "@/lib/utils";

export function CategoryCards() {
  return (
    <section id="categories" className="relative py-16 sm:py-24 lg:py-32" aria-label="Shop by category">
      <Container>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category, i) => (
            <Reveal key={category.title} delay={i * 0.08} className={cn(i === 0 && "sm:col-span-2 lg:col-span-1")}>
              <motion.div whileHover="hover" initial="rest" animate="rest" className="group">
                <Link
                  href={category.href}
                  className="relative block aspect-[4/5] overflow-hidden rounded-3xl bg-ink-800 lg:aspect-[3/4]"
                >
                  <motion.div
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.08 },
                    }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={category.image}
                      alt={`${category.title} category`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </motion.div>

                  <motion.div
                    variants={{
                      rest: { opacity: 0.35 },
                      hover: { opacity: 0.85 },
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                    <div>
                      <p className="mb-1 text-[10px] uppercase tracking-[0.35em] text-white/50">
                        {category.tagline}
                      </p>
                      <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white sm:text-[1.7rem]">
                        {category.title}
                      </h3>
                    </div>
                    <motion.span
                      variants={{
                        rest: { x: -10, opacity: 0 },
                        hover: { x: 0, opacity: 1 },
                      }}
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
