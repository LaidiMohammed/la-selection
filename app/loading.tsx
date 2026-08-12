import { LogoMark } from "@/components/layout/logo";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6">
      <LogoMark gradientId="loading-gold" className="h-16 w-16 animate-pulseGlow" />
      <p className="text-[10px] uppercase tracking-[0.5em] text-white/40" aria-live="polite">
        Loading the selection…
      </p>
    </div>
  );
}
