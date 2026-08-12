"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  MapPin,
  Music2,
  Phone,
  Send,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { contactInfo } from "@/data/site";

const inputClasses =
  "w-full rounded-2xl border border-white/10 bg-ink-950/70 px-5 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.subject.trim().length < 3) next.subject = "Choose a subject";
    if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    /**
     * SUPABASE-READY: swap the timeout below with an insert into a
     * `contact_messages` table, e.g.:
     *
     *   const { error } = await supabase.from("contact_messages").insert({
     *     name: form.name, email: form.email, subject: form.subject, message: form.message,
     *   });
     */
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("sent");
    setForm(initialForm);
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <Container className="py-16 sm:py-24 lg:py-32">
      <Reveal className="mb-14">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
          Get in touch
        </p>
        <h1 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-6xl">
          Contact Us
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50 sm:text-base">
          A question about a boot, a restock request, a club order — we read everything.
          Reach us through the form or drop by the store.
        </p>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-3xl border border-white/10 bg-ink-900/60 p-6 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className={inputClasses}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@club.com"
                  className={inputClasses}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-2 text-xs text-red-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
                Subject
              </label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={set("subject")}
                className={`${inputClasses} appearance-none`}
                aria-invalid={Boolean(errors.subject)}
              >
                <option value="">Choose a subject…</option>
                <option>Product availability</option>
                <option>Order & shipping</option>
                <option>Returns & exchanges</option>
                <option>Club / team orders</option>
                <option>Other</option>
              </select>
              {errors.subject && <p className="mt-2 text-xs text-red-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={6}
                value={form.message}
                onChange={set("message")}
                placeholder="Tell us everything…"
                className={`${inputClasses} resize-none`}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="mt-2 text-xs text-red-400">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={status === "sending"}
              className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : status === "sent" ? (
                <>
                  <Check className="h-4 w-4" /> Message sent — merci !
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Message
                </>
              )}
            </motion.button>

            {status === "sent" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-xs uppercase tracking-[0.2em] text-gold-light"
                role="status"
              >
                We reply within 24 hours, in shaa Allah.
              </motion.p>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex h-full flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 sm:p-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                Store
              </h2>
              <div className="mt-5 space-y-4 text-sm text-white/70">
                <a
                  href={contactInfo.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-gold-light"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  {contactInfo.address}
                </a>
                <a
                  href={contactInfo.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                  {contactInfo.phone}
                </a>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-gold-light" />
                  {contactInfo.hours}
                </p>
                <p className="pl-7 text-xs text-white/40">{contactInfo.hoursNote}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 sm:p-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                Follow The Selection
              </h2>
              <div className="mt-5 flex gap-3">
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
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-gold/50 hover:text-gold-light"
                    aria-label={`Follow us on ${label}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-3xl border border-white/10">
              <iframe
                title="La Sélection — Gué de Constantine"
                src={contactInfo.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 300 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-full min-h-[300px] w-full"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </Container>
  );
}
