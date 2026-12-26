import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Clock, Gauge, Search } from "lucide-react";
import { CTABand, FaqSection, FareCalculator, PageHero } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { ROUTES, SEO_PAGES, faqSchema } from "@/lib/site";

const FAQS = [
  { q: "What is the difference between one way and round trip fares?", a: "One way trips are billed on the actual distance travelled, so you don't pay for the driver's return. Round trips are billed at a minimum of 250 km per day plus driver bata." },
  { q: "Will the same driver stay for the whole tour?", a: "Yes. One chauffeur stays with you for the full itinerary, including multi-day trips." },
  { q: "Are night driving charges applicable?", a: "A night halt allowance applies for trips where the driver stays overnight outside Chennai. It is included in the quote we share upfront." },
  { q: "Which vehicles suit long outstation trips?", a: "Innova Crysta and Hycross are the most comfortable for 4–7 passengers. For larger groups, the 12 or 17 seater tempo traveller works best." },
];

export const Route = createFileRoute("/outstation-taxi")({
  head: () => ({
    meta: [
      { title: "Outstation Taxi from Chennai | One Way & Round Trip — KRR CABS" },
      { name: "description", content: "Outstation cabs from Chennai to Bangalore, Tirupati, Pondicherry, Madurai and more. One way and round trip options with fixed fares." },
      { property: "og:title", content: "Outstation Taxi from Chennai — KRR CABS" },
      { property: "og:description", content: "Long distance taxi from Chennai with highway-experienced chauffeurs and transparent pricing." },
      { property: "og:url", content: "/outstation-taxi" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/outstation-taxi" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: Outstation,
});

function Outstation() {
  const [q, setQ] = useState("");
  const filtered = ROUTES.filter((r) => r.to.toLowerCase().includes(q.trim().toLowerCase()));
  const seoSlugs = new Set(SEO_PAGES.map((p) => p.slug));

  return (
    <>
      <PageHero
        eyebrow="Outstation"
        title="Outstation taxi from Chennai"
        subtitle="One way and round trip travel across Tamil Nadu, Karnataka, Kerala and Andhra Pradesh — with drivers who know these highways by heart."
      />

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Route search" title="Find your route" subtitle="Search a destination to see distance, travel time and fares." />

          <Reveal className="mx-auto mt-10 flex max-w-xl items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3.5 shadow-luxe">
            <Search className="size-4 text-gold" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search destination — e.g. Bangalore"
              aria-label="Search destination"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r, i) => {
              const card = (
                <div className="group h-full rounded-3xl border border-border bg-card p-7 card-lift">
                  <p className="eyebrow">Outstation route</p>
                  <h3 className="mt-3 font-heading text-xl font-semibold">
                    Chennai <span className="text-gold">→</span> {r.to}
                  </h3>
                  <div className="mt-5 flex gap-5 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Gauge className="size-4 text-gold" /> {r.km} km
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-4 text-gold" /> {r.hrs}
                    </span>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-gold uppercase">
                    View fares <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              );
              return (
                <Reveal key={r.to} delay={i * 0.04}>
                  {seoSlugs.has(r.slug) ? (
                    <Link to="/taxi/$slug" params={{ slug: r.slug }} className="block h-full">
                      {card}
                    </Link>
                  ) : (
                    card
                  )}
                </Reveal>
              );
            })}
          </div>
          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-sm text-muted-foreground">
              We drive well beyond this list — message us with your destination for a quote.
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-xl px-6">
          <FareCalculator />
        </div>
      </section>

      <FaqSection faqs={FAQS} />
      <CTABand title="Planning an outstation trip?" />
    </>
  );
}
