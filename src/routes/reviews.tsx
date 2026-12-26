import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote, PlayCircle } from "lucide-react";
import { CTABand, InstagramReels, PageHero, ReviewsSlider } from "@/components/site/blocks";
import { Counter, Reveal, SectionHeading } from "@/components/site/motion";
import { REVIEWS, SITE } from "@/lib/site";

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: SITE.name,
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "500" },
  review: REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    reviewBody: r.text,
  })),
};

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews | 4.9 Rated Chennai Cabs — KRR CABS" },
      { name: "description", content: "Read Google reviews for KRR CABS Chennai. Rated 4.9 by 500+ travellers for punctual pickups, clean cars and transparent fares." },
      { property: "og:title", content: "Customer Reviews — KRR CABS Chennai" },
      { property: "og:description", content: "4.9 stars from 500+ Chennai travellers — see what our customers say." },
      { property: "og:url", content: "/reviews" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(reviewSchema) }],
  }),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Rated 4.9 by Chennai travellers"
        subtitle="Fifteen years of repeat customers — here is what they say about riding with KRR CABS."
      />

      <section className="bg-gradient-navy py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 lg:grid-cols-4">
          <Counter value={500} label="Google Reviews" />
          <Counter value={1000} label="Trips Completed" />
          <Counter value={15} label="Years Experience" />
          <Counter value={98} suffix="%" label="On-Time Pickups" />
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Google Reviews" title="In our customers' words" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.05}>
                <article className="h-full rounded-3xl border border-border bg-card p-7 card-lift">
                  <Quote className="size-7 text-gold/40" />
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-full bg-gradient-navy font-display text-sm font-bold text-gold">
                      {r.initials}
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold">{r.name}</p>
                      <div className="mt-1 flex gap-0.5">
                        {Array.from({ length: r.rating }).map((_, s) => (
                          <Star key={s} className="size-3.5 fill-gold text-gold" />
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Video stories" title="Customer testimonials" subtitle="Short clips from families and corporate clients after their trips." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {["Tirupati family trip", "Airport transfer at 3 AM", "Corporate offsite to Pondicherry"].map(
              (v, i) => (
                <Reveal key={v} delay={i * 0.06}>
                  <div className="group relative flex aspect-video items-center justify-center overflow-hidden rounded-3xl bg-gradient-navy card-lift">
                    <PlayCircle className="size-14 text-gold transition-transform group-hover:scale-110" />
                    <p className="absolute bottom-5 left-5 text-sm font-medium text-primary-foreground">
                      {v}
                    </p>
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      <ReviewsSlider />
      <InstagramReels />
      <CTABand title="Join 500+ happy customers" />
    </>
  );
}
