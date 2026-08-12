"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Check,
  Facebook,
  Instagram,
  MapPin,
  Music2,
  Phone,
  Send,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { useAdmin } from "@/components/providers/admin-provider";
import {
  contactInfo,
  footerCompanyLinks,
  footerHelpLinks,
  footerShopLinks,
} from "@/data/site";

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group relative text-sm text-white/55 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold-light transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { isUnlocked } = useAdmin();

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  const socials = [
    { label: "Facebook", href: contactInfo.facebook, icon: Facebook },
    { label: "TikTok", href: contactInfo.tiktok, icon: Music2 },
    { label: "Instagram", href: contactInfo.instagram, icon: Instagram },
  ];

  return (
    <footer className="border-t border-white/10 bg-ink-900/60">
      <Container className="pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pb-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/45">
              The selection for players who refuse to be ordinary. Premium boots, kits and
              training gear — only what deserves the badge.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/50">
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-gold-light" /> {contactInfo.phone}
              </a>
              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <MapPin className="h-4 w-4 text-gold-light" /> {contactInfo.addressShort}
              </a>
            </div>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-gold/50 hover:text-gold-light"
                  aria-label={`Follow us on ${label}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop" links={footerShopLinks} />
          <FooterColumn title="Help" links={footerHelpLinks} />
          <FooterColumn title="Company" links={footerCompanyLinks} />

          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
              Newsletter
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-white/45">
              First access to drops, restocks and members-only prices.
            </p>
            {subscribed ? (
              <p
                className="flex items-center gap-2 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-gold-light"
                role="status"
              >
                <Check className="h-4 w-4" /> Welcome to the selection.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@club.com"
                  className="h-11 flex-1 rounded-full border border-white/10 bg-ink-950 px-5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink-950 transition-all hover:bg-gold-light active:scale-90"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              {["CIB", "EDAHABIA", "YASSIR PAY", "CCP", "COD"].map((p) => (
                <span
                  key={p}
                  className="rounded-md border border-white/10 px-2.5 py-1 text-[9px] font-semibold tracking-[0.15em] text-white/40"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} La Sélection — Gué de Constantine. All rights reserved.
          </p>
          {isUnlocked && (
            <Link
              href="/admin"
              className="text-[10px] uppercase tracking-[0.3em] text-gold/60 transition-colors hover:text-gold-light"
            >
              Admin
            </Link>
          )}
          <p className="max-w-md text-center text-[9px] leading-relaxed text-white/20 sm:text-right">
            Photos: Wikimedia Commons (CC BY / CC BY-SA / CC0 / Public domain) — Arne Müseler,
            Pangalau, Ras & Juha Makkonen, László Szalai, Santeri Viinamäki, Joe Mabel, BrokenSphere,
            Christian David, Lukas Koster, Ik ben groot, brieeze, Karamanli86, Ben Sutherland, Zakarie
            Faibis, Carlos Delgado, Hossein Zohrevand, Helfer Emilio, MichaelEmilio, Faycal.09
          </p>
        </div>
      </Container>
    </footer>
  );
}
