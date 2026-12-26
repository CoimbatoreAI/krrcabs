import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Fuel, Snowflake, Users, RotateCw } from "lucide-react";
import { CTABand, FaqSection, PageHero, WhatsAppButton } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { FLEET, faqSchema } from "@/lib/site";

const FAQS = [
  { q: "Which vehicle suits a family of five with luggage?", a: "An Innova or Innova Crysta. It seats 7 comfortably and takes 4–5 large bags, with a roof carrier available if needed." },
  { q: "Are all vehicles air conditioned?", a: "Yes, every car and tempo traveller in our fleet is air conditioned and serviced on schedule." },
  { q: "Can I request a specific car model?", a: "Yes. Tell us the model when booking and we'll confirm availability for your dates." },
];

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Our Fleet | Sedans, SUVs & Tempo Travellers — KRR CABS Chennai" },
      { name: "description", content: "Explore the KRR CABS Chennai fleet — Swift Dzire, Etios, Innova Crysta, Kia Carens, Hycross and 12 to 35 seater tempo travellers and coaches." },
      { property: "og:title", content: "Our Fleet — KRR CABS Chennai" },
      { property: "og:description", content: "Premium sedans, SUVs and tempo travellers, all AC, GPS-tracked and sanitised." },
      { property: "og:url", content: "/fleet" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/fleet" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: Fleet,
});

function Fleet() {
  return (
    <>
      <PageHero
        eyebrow="Our fleet"
        title="Cars chosen for long, comfortable days"
        subtitle="Every vehicle is air conditioned, GPS-tracked, sanitised before each trip and serviced on a fixed schedule."
      />

      {FLEET.map((group, gi) => (
        <section key={group.category} className={gi % 2 === 0 ? "bg-background py-24" : "bg-secondary py-24"}>
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              eyebrow={`Category 0${gi + 1}`}
              title={group.category}
              subtitle={
                group.category === "Premium Sedan"
                  ? "Best value for city travel, airport runs and 2–4 passenger trips."
                  : group.category === "SUV"
                    ? "The most requested category — space, comfort and highway stability."
                    : "Group travel for weddings, corporate offsites and pilgrimage parties."
              }
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.cars.map((car, i) => (
                <Reveal key={car.name} delay={i * 0.05}>
                  <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card card-lift">
                    <div className="relative aspect-4/3 overflow-hidden bg-navy">
                      <img
                        src={car.image}
                        alt={car.name}
                        loading="lazy"
                        width={1200}
                        height={800}
                        className="size-full object-cover transition-all duration-[900ms] group-hover:scale-110 group-hover:-rotate-1 group-hover:brightness-110"
                      />
                      <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full glass-card px-3 py-1.5 text-[0.65rem] font-bold tracking-wider text-primary-foreground uppercase opacity-0 transition-opacity group-hover:opacity-100">
                        <RotateCw className="size-3 text-gold" /> 360° view
                      </span>
                    </div>
                    <div className="p-7">
                      <h3 className="font-heading text-lg font-semibold">{car.name}</h3>
                      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="size-4 text-gold" /> {car.pax} passengers
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Briefcase className="size-4 text-gold" /> {car.bags} bags
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Snowflake className="size-4 text-gold" /> {car.ac}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Fuel className="size-4 text-gold" /> {car.fuel}
                        </div>
                      </dl>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <WhatsAppButton message={`Hi KRR CABS, I would like to book a ${group.category}.`} />
            </div>
          </div>
        </section>
      ))}

      <FaqSection faqs={FAQS} />
      <CTABand title="Not sure which vehicle you need?" subtitle="Tell us your group size and route — we'll recommend the right car." />
    </>
  );
}
