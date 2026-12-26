import { createFileRoute } from "@tanstack/react-router";
import { Clock, Car, MapPin, ShieldCheck } from "lucide-react";
import { CTABand, FaqSection, FareCalculator, PageHero } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { faqSchema } from "@/lib/site";

const PACKAGES = [
  { name: "4 Hrs / 40 Km", desc: "Short city errands, meetings and shopping runs." },
  { name: "8 Hrs / 80 Km", desc: "Full-day Chennai sightseeing or business travel." },
  { name: "12 Hrs / 120 Km", desc: "Extended day with multiple stops across the city." },
  { name: "Monthly Rental", desc: "Dedicated car and driver for regular commutes." },
];

const AREAS = [
  "T Nagar", "Adyar", "Velachery", "OMR / Sholinganallur", "Anna Nagar", "Tambaram",
  "Porur", "Guindy", "Thousand Lights", "Nungambakkam", "Perungudi", "Ambattur",
];

const FAQS = [
  { q: "What is included in a local cab package?", a: "The quoted hours and kilometres, driver bata and fuel. Extra hours and kilometres are charged at a published rate, and toll or parking is billed at actuals." },
  { q: "Can I book a local cab for a few hours only?", a: "Yes. Our shortest package is 4 hours / 40 km, ideal for meetings, hospital visits or shopping." },
  { q: "Do you offer monthly car rental in Chennai?", a: "Yes, with a dedicated vehicle and chauffeur. Pricing depends on the vehicle, usage hours and duty area." },
];

export const Route = createFileRoute("/local-cab-services")({
  head: () => ({
    meta: [
      { title: "Local Cab Services in Chennai | Hourly Packages — KRR CABS" },
      { name: "description", content: "Chennai local cab packages — 4hrs/40km, 8hrs/80km and monthly rentals with professional chauffeurs. Doorstep pickup across the city." },
      { property: "og:title", content: "Local Cab Services in Chennai — KRR CABS" },
      { property: "og:description", content: "Hourly and full-day Chennai city cab packages with clean cars and verified drivers." },
      { property: "og:url", content: "/local-cab-services" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/local-cab-services" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: LocalCabs,
});

function LocalCabs() {
  return (
    <>
      <PageHero
        eyebrow="Local cabs"
        title="Chennai local cab packages"
        subtitle="Hourly and full-day city travel with a chauffeur who knows every shortcut from Marina to OMR."
      />

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Packages" title="Pick the package that fits your day" subtitle="Transparent hourly rates with no surge pricing at any hour." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05}>
                <div className="h-full rounded-3xl border border-border bg-card p-7 card-lift">
                  <Clock className="size-6 text-gold" />
                  <h3 className="mt-4 font-heading text-lg font-semibold">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Coverage" title="We pick up across every Chennai neighbourhood" />
            <div className="mt-10 flex flex-wrap gap-3">
              {AREAS.map((a, i) => (
                <Reveal key={a} delay={i * 0.02}>
                  <span className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium">
                    <MapPin className="size-3.5 text-gold" /> {a}
                  </span>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                { icon: Car, title: "Choice of vehicle", text: "Sedan, SUV or tempo depending on your group." },
                { icon: ShieldCheck, title: "Verified chauffeurs", text: "Licensed, background-checked and courteous." },
              ].map((f) => (
                <Reveal key={f.title}>
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <f.icon className="size-5 text-gold" />
                    <h3 className="mt-3 font-heading text-base font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <FareCalculator />
        </div>
      </section>

      <FaqSection faqs={FAQS} />
      <CTABand title="Need a cab in Chennai today?" />
    </>
  );
}
