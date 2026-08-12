"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  link?: { label: string; href: string };
}

export function SectionHeading({ kicker, title, link }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-14">
      <div>
        {kicker && (
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
            {kicker}
          </p>
        )}
        <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-5xl">
          {title}
        </h2>
      </div>
      {link && (
        <motion.span whileHover={{ x: 4 }} whileTap={{ scale: 0.97 }} className="inline-flex">
          <Link
            href={link.href}
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-gold-light"
          >
            {link.label}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </Link>
        </motion.span>
      )}
    </Reveal>
  );
}
