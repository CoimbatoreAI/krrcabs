import { type ReactNode, useMemo, useState } from "react";
import { MessageCircle, Phone, Star, Quote, Instagram } from "lucide-react";
import { FARE_RATES, REVIEWS, SITE, telLink, waLink } from "@/lib/site";
import { Reveal, SectionHeading, ZoomReveal } from "./motion";
import heroCab from "@/assets/hero-cab.jpg";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-navy pb-20 pt-40 sm:pt-48">
      <img
        src={heroCab}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1920}
        height={1088}
        className="absolute inset-0 size-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/60" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold text-primary-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton />
            <CallButton />
          </div>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function WhatsAppButton({ message }: { message?: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-2xl bg-whatsapp px-7 py-4 font-display text-sm font-bold tracking-wide text-whatsapp-foreground shadow-gold transition-transform hover:scale-[1.04]"
    >
      <MessageCircle className="size-5" /> Book on WhatsApp
    </a>
  );
}

export function CallButton() {
  return (
    <a
      href={telLink()}
      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-gold px-7 py-4 font-display text-sm font-bold tracking-wide text-gold-foreground shadow-gold transition-transform hover:scale-[1.04]"
    >
      <Phone className="size-5" /> Call Now
    </a>
  );
}

export function CTABand({
  title = "Ready to ride with Chennai's most trusted chauffeurs?",
  subtitle = "Share your pickup point and travel date — we confirm the vehicle and a fixed fare within minutes.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-gradient-navy py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="eyebrow">Book in 60 seconds</p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">{subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton />
            <CallButton />
          </div>
          <p className="mt-6 text-sm text-primary-foreground/60">
            24/7 helpline · +91 {SITE.phones[0]} · +91 {SITE.phones[1]}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details className="group rounded-2xl border border-border bg-card p-6 transition-shadow open:shadow-luxe">
                <summary className="cursor-pointer list-none font-heading text-base font-semibold text-navy marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSlider() {
  const doubled = [...REVIEWS, ...REVIEWS];
  return (
    <section className="overflow-hidden bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Google Reviews"
          title="Rated 4.9 by 500+ Chennai travellers"
          subtitle="Real feedback from families, tourists and corporate clients who ride with KRR CABS."
        />
        <div className="mt-6 flex items-center justify-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-gold text-gold" />
          ))}
          <span className="ml-2 font-display text-sm font-bold text-navy">4.9 / 5.0</span>
        </div>
      </div>

      <div className="group relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-[marquee_46s_linear_infinite] gap-6 px-6 group-hover:[animation-play-state:paused]">
          {doubled.map((r, i) => (
            <article
              key={`${r.name}-${i}`}
              className="w-[340px] shrink-0 rounded-3xl border border-border bg-card p-7 card-lift"
            >
              <Quote className="size-7 text-gold/40" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-gradient-navy font-display text-sm font-bold text-gold">
                  {r.initials}
                </span>
                <div>
                  <p className="font-heading text-sm font-semibold text-navy">{r.name}</p>
                  <div className="mt-1 flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}

export function InstagramReels() {
  const reels = [
    "Innova Crysta airport pickup",
    "Tirupati darshan trip vlog",
    "Tempo traveller family tour",
    "Chennai city night drive",
    "Kodaikanal hill route",
    "Wedding fleet setup",
  ];
  return (
    <section className="bg-navy py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          light
          eyebrow="@krrcabs"
          title="Reels from the road"
          subtitle="Trips, fleet walkarounds and happy customers — follow our journey on Instagram."
        />
        <div className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-5">
            {[...reels, ...reels].map((r, i) => (
              <div
                key={`${r}-${i}`}
                className="relative flex h-72 w-48 shrink-0 items-end overflow-hidden rounded-3xl glass-card p-4"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                <div className="relative">
                  <Instagram className="size-5 text-gold" />
                  <p className="mt-2 text-xs font-medium text-primary-foreground/85">{r}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-gold px-7 py-3.5 font-display text-sm font-bold text-gold-foreground shadow-gold transition-transform hover:scale-[1.04]"
          >
            <Instagram className="size-4" /> Follow @krrcabs
          </a>
        </div>
      </div>
    </section>
  );
}

export function FareCalculator() {
  return (
    <ZoomReveal className="rounded-[2rem] border border-border bg-card p-8 shadow-luxe">
      <p className="eyebrow">Quick Quote</p>
      <h3 className="mt-3 font-heading text-2xl font-bold">Request a trip estimate</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us your destination, travel date, and preferred vehicle. We offer the best rates in Chennai!
      </p>

      <div className="mt-7 flex flex-col items-center gap-4 text-center">
        <WhatsAppButton message="Hi KRR CABS, I would like to get a quote for a trip." />
        <p className="text-xs text-muted-foreground">We usually reply within minutes.</p>
      </div>
    </ZoomReveal>
  );
}
