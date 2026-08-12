import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-display text-8xl font-bold text-gold-light sm:text-9xl">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-white">
        Off the pitch
      </h1>
      <p className="mt-3 max-w-sm text-sm text-white/45">
        The page you&apos;re looking for has been substituted off. Back to the match?
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light"
      >
        Return Home
      </Link>
    </Container>
  );
}
