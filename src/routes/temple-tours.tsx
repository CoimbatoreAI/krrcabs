import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flame } from "lucide-react";
import templeImg from "@/assets/temple.jpg";
import { CTABand, FaqSection, PageHero } from "@/components/site/blocks";
import { SectionHeading, ZoomReveal } from "@/components/site/motion";
import { TEMPLE_TOURS, faqSchema } from "@/lib/site";

const FAQS = [
  { q: "Do you arrange Tirupati darshan tickets?", a: "We guide you on the darshan slots and timings, and plan the drive around your booking. Ticket booking itself is done by the temple trust online." },
  { q: "Can elderly passengers travel comfortably?", a: "Yes. We recommend the Innova Crysta for elders, plan additional rest stops, and our chauffeurs assist with boarding and luggage." },
  { q: "How many temples can be covered in one day?", a: "Kanchipuram covers 4–5 temples in a day. The Kumbakonam navagraha circuit is best done over two days." },
];

export const Route = createFileRoute("/temple-tours")({
  head: () => ({
    meta: [
      { title: "Temple Tour Packages from Chennai | Tirupati & More — KRR CABS" },
      { name: "description", content: "Temple tour packages from Chennai — Tirupati, Kanchipuram, Kumbakonam navagraha circuit, Velankanni and more with experienced pilgrimage drivers." },
      { property: "og:title", content: "Temple Tour Packages from Chennai — KRR CABS" },
      { property: "og:description", content: "Pilgrimage tours from Chennai with chauffeurs who know darshan timings and elder-friendly routes." },
      { property: "og:url", content: "/temple-tours" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/temple-tours" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: TempleTours,
});

function TempleTours() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);

  return (
    <>
      <PageHero
        eyebrow="Temple tours"
        title="Pilgrimage journeys from Chennai"
        subtitle="Darshan-aware itineraries, elder-friendly pacing and chauffeurs who have driven these routes hundreds of times."
      />

      <section ref={ref} className="relative overflow-hidden bg-navy py-28">
        <motion.img
          src={templeImg}
          alt="Temple gopuram at sunrise"
          loading="lazy"
          width={1600}
          height={1000}
          style={{ y }}
          className="absolute inset-0 size-[126%] object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/70 to-navy" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading light eyebrow="Packages" title="Choose your pilgrimage" subtitle="Single-day darshans and multi-day circuits, all with a dedicated vehicle." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLE_TOURS.map((t, i) => (
              <ZoomReveal key={t.name} delay={i * 0.04}>
                <div className="h-full rounded-3xl glass-card p-7 transition-transform duration-500 hover:-translate-y-2">
                  <Flame className="size-5 text-gold" />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-primary-foreground">
                    {t.name}
                  </h3>
                  <p className="mt-2 text-sm text-primary-foreground/70">{t.note}</p>
                </div>
              </ZoomReveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} />
      <CTABand title="Plan your temple tour" subtitle="Tell us the temples and travel dates — we'll build the itinerary and quote." />
    </>
  );
}
