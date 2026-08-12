"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span
          key={i}
          className="flex items-center gap-8 px-4 font-display text-sm font-medium uppercase tracking-[0.35em] text-white/70"
        >
          {item}
          <span className="h-1 w-1 rounded-full bg-gold" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn("relative flex overflow-hidden py-5", className)}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row}
        {row}
      </div>
    </div>
  );
}
