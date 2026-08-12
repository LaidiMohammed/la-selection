"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0" aria-hidden="true">
        <motion.img
          src="/images/stadium-premier.jpg"
          alt=""
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/30 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 to-transparent" />
      </motion.div>

      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <motion.div
        style={{ y: contentY }}
        className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-40 sm:px-8 sm:pb-32 lg:px-12"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="mb-6 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.5em] text-gold-light"
          >
            <span className="h-px w-12 bg-gold-light/60" aria-hidden="true" />
            La Sélection — Est. For the Chosen
          </motion.p>

          <motion.h1
            variants={item}
            className="text-shadow-hero font-display text-[17vw] font-bold uppercase leading-[0.9] tracking-tight text-white sm:text-8xl lg:text-[8.5rem]"
          >
            Be
            <span className="block text-gold-light">Selected</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
          >
            The world&apos;s finest boots, kits and training gear — curated for those who
            play like it means everything.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/shop" size="lg">
              Shop Now
            </Button>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:border-gold-light hover:text-gold-light"
            >
              Explore
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-white/40 lg:flex"
        aria-hidden="true"
      >
        <span className="h-px w-16 bg-white/20" />
        Scroll
      </motion.div>
    </section>
  );
}
