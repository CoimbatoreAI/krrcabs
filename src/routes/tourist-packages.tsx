import { createFileRoute } from "@tanstack/react-router";
import { CTABand, FaqSection, PageHero } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { DESTINATIONS, faqSchema } from "@/lib/site";

const FAQS = [
  { q: "Do your tour packages include a guide?", a: "Our chauffeurs share local context on the drive. Licensed guides at heritage sites can be arranged on request for an extra fee." },
  { q: "Can you plan a Kodaikanal or Ooty trip from Chennai?", a: "Yes. These are typically 3–4 day round trips with hill-experienced drivers and a well-serviced SUV." },
  { q: "Are hotel bookings included?", a: "We can recommend and coordinate hotels along your route, but the booking is made in your name directly." },
];

export const Route = createFileRoute("/tourist-packages")({
  head: () => ({
    meta: [
      { title: "Chennai Tour Packages | Mamallapuram, Ooty, Auroville — KRR CABS" },
      { name: "description", content: "Tourist packages from Chennai — Mamallapuram, Marina Beach, Auroville, Pichavaram, Kodaikanal, Ooty and Yercaud with private cab and chauffeur." },
      { property: "og:title", content: "Chennai Tour Packages — KRR CABS" },
      { property: "og:description", content: "Beaches, heritage sites, wildlife and hill stations, planned end to end with your own chauffeur." },
      { property: "og:url", content: "/tourist-packages" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/tourist-packages" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: TourPackages,
});

function TourPackages() {
  return (
    <>
      <PageHero
        eyebrow="Tour packages"
        title="Explore Tamil Nadu at your own pace"
        subtitle="Private cab tours to the coast, the heritage towns and the hills — no fixed group, no rushed schedule."
      />

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Destinations" title="Where our guests go" subtitle="Every itinerary is customisable — add a stop, stay a night longer, start earlier." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.04}>
                <article className="group relative h-80 overflow-hidden rounded-3xl card-lift">
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h3 className="font-heading text-xl font-semibold text-primary-foreground">{d.name}</h3>
                    <p className="mt-1.5 text-sm text-primary-foreground/75">{d.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} />
      <CTABand title="Design your Tamil Nadu itinerary" />
    </>
  );
}
