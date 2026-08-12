import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Facebook, Instagram, MapPin, Music2, Navigation, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/site";
import { contactInfo } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story of La Sélection — the store for players who refuse to be ordinary.",
};

const stats = [
  { value: "2014", label: "Founded in Paris" },
  { value: "120+", label: "Clubs outfitted" },
  { value: "50k", label: "Players equipped" },
  { value: "4.9★", label: "Average rating" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/stadium-ligue1.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/60 to-ink-950" />
        </div>
        <Container className="relative">
          <Reveal>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.5em] text-gold-light">
              About La Sélection
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-7xl">
              For Those Who <span className="text-gold-light">Refuse</span> To Be Ordinary
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              La Sélection started in a Paris garage with 40 pairs of boots and one belief:
              footballers deserve better than racks of forgettable gear. We curate the finest
              boots, kits and training equipment from Nike, Adidas, Puma and New Balance — and
              we only carry what we would wear ourselves.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 text-center sm:p-8">
                  <p className="font-display text-3xl font-semibold text-gold-light sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/45">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <Reveal>
                <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white">
                  Why Be Selected
                </h2>
              </Reveal>
            </div>
            <div className="space-y-8 lg:col-span-2">
              {[
                {
                  title: "Curated, never crowded",
                  body: "Each season we test hundreds of products and keep only a few dozen. If it's on our shelf, it earned its place.",
                },
                {
                  title: "Genuine, guaranteed",
                  body: "Every item is sourced directly from the brand or an official distributor, verified and backed by our authenticity promise.",
                },
                {
                  title: "Players first",
                  body: "Our team still plays three nights a week. We know what breaks, what slips and what flies — and we stock accordingly.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="flex gap-5">
                    <span className="font-display text-2xl font-semibold text-gold/50">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/50">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="mt-16 flex flex-col items-center gap-5 rounded-3xl border border-gold/20 bg-gold/5 px-8 py-14 text-center sm:mt-20">
            <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
              Ready to join the selection?
            </h2>
            <p className="max-w-md text-sm text-white/55">
              Boots, kits, training gear — everything a player needs to be chosen.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.slice(0, 3).map((c) => (
                <Button key={c.title} href={c.href} variant="outline" size="md">
                  {c.title}
                </Button>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-white/10 bg-ink-900/40 py-20 sm:py-24" aria-label="Visit the store">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
                Visit the store
              </p>
              <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-5xl">
                Find Us In Constantine
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <Navigation className="h-4 w-4" /> Get Directions
              </a>
            </Reveal>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
            <Reveal className="flex flex-col gap-6">
              <div className="rounded-3xl border border-white/10 bg-ink-950/60 p-6 sm:p-8">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                  Address
                </h3>
                <p className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-white/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  {contactInfo.address}
                </p>

                <h3 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                  Phone
                </h3>
                <a
                  href={contactInfo.phoneHref}
                  className="mt-3 flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                  {contactInfo.phone}
                </a>

                <h3 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                  Opening Hours
                </h3>
                <p className="mt-3 flex items-center gap-3 text-sm text-white/70">
                  <Clock className="h-4 w-4 shrink-0 text-gold-light" />
                  {contactInfo.hours}
                </p>
                <p className="mt-2 pl-7 text-xs text-white/40">{contactInfo.hoursNote}</p>

                <h3 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                  Follow Us
                </h3>
                <div className="mt-3 flex gap-3">
                  {[
                    { label: "Facebook", href: contactInfo.facebook, icon: Facebook },
                    { label: "TikTok", href: contactInfo.tiktok, icon: Music2 },
                    { label: "Instagram", href: contactInfo.instagram, icon: Instagram },
                  ].map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-gold/50 hover:text-gold-light"
                      aria-label={`Follow us on ${label}`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full min-h-[360px] overflow-hidden rounded-3xl border border-white/10">
                <iframe
                  title="La Sélection — Gué de Constantine"
                  src={contactInfo.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 360 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="block h-full w-full"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
