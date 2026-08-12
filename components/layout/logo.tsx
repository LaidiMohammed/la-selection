import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  gradientId?: string;
  compact?: boolean;
  onClick?: () => void;
}

export function LogoMark({ gradientId = "logo-gold", className }: { gradientId?: string; className?: string }) {
  return (
    <span
      className={cn("relative inline-block shrink-0 overflow-hidden rounded-full", className)}
      aria-hidden="true"
    >
      <Image
        src="/images/logo.jpg"
        alt=""
        fill
        sizes="64px"
        priority
        className="object-cover"
      />
    </span>
  );
}

export function Logo({ className, gradientId = "logo-gold", compact = false, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="LA SÉLECTION — back to home"
      className={cn(
        "group flex items-center gap-3 transition-transform duration-500 hover:scale-105",
        className
      )}
    >
      <LogoMark
        gradientId={gradientId}
        className="h-10 w-10 drop-shadow-[0_0_14px_rgba(201,162,75,0.35)] transition-all duration-500 group-hover:drop-shadow-[0_0_22px_rgba(201,162,75,0.6)] sm:h-11 sm:w-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 group-hover:text-gold-light sm:text-xl">
          La Sélection
        </span>
        {!compact && (
          <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.45em] text-white/45 sm:block">
            Be&nbsp;Selected
          </span>
        )}
      </span>
    </Link>
  );
}
