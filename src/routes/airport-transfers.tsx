import { createFileRoute } from "@tanstack/react-router";
import { PlaneLanding, PlaneTakeoff, Clock, Luggage, BellRing } from "lucide-react";
import { CTABand, FaqSection, PageHero } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { faqSchema } from "@/lib/site";

// FARES completely removed on request

const FAQS = [
  { q: "Do you track flight delays?", a: "Yes. Share your flight number when booking and we monitor it. If the flight is delayed, the pickup shifts automatically with reasonable free waiting time." },
  { q: "Where does the driver wait at Chennai airport?", a: "At the arrivals exit of Terminal 1 (domestic) or Terminal 4 (international) with a name board, and we share the driver's number and vehicle details in advance." },
  { q: "Can I book an airport drop at 3 AM?", a: "Yes. We operate 24/7 and confirm early-morning pickups with a call the previous evening." },
  { q: "Is extra luggage a problem?", a: "Choose an Innova Crysta or tempo traveller for large luggage. Roof carriers are available on request at no extra cost." },
];

export const Route = createFileRoute("/airport-transfers")({
  head: () => ({
    meta: [
      { title: "Chennai Airport Transfers | Flight-Tracked Taxi — KRR CABS" },
      { name: "description", content: "Chennai airport taxi with flight tracking, meet & greet and 24/7 availability. Fixed fares for pickups and drops at MAA Terminal 1 and 4." },
      { property: "og:title", content: "Chennai Airport Transfers — KRR CABS" },
      { property: "og:description", content: "Flight-tracked airport pickups and drops with fixed fares and premium vehicles." },
      { property: "og:url", content: "/airport-transfers" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/airport-transfers" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: Airport,
});

function Airport() {
  return (
    <>
      <PageHero
        eyebrow="Airport transfers"
        title="Chennai airport pickups & drops"
        subtitle="Flight-tracked arrivals, meet & greet at the terminal, and a fixed fare agreed before you board."
      />

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="How it works" title="Zero-stress airport travel" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BellRing, title: "Share flight details", text: "Send your flight number and terminal on WhatsApp." },
              { icon: PlaneLanding, title: "We track the flight", text: "Pickup time adjusts automatically for delays." },
              { icon: Luggage, title: "Meet & greet", text: "Chauffeur waits at arrivals with a name board." },
              { icon: PlaneTakeoff, title: "Fixed fare drop", text: "No meter surprises — pay the quoted amount." },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card p-7 card-lift">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-navy">
                    <s.icon className="size-5 text-gold" />
                  </span>
                  <h3 className="mt-5 font-heading text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* section removed because it only displays prices */}

      <FaqSection faqs={FAQS} />
      <CTABand title="Landing in Chennai soon?" subtitle="Send us your flight number and we'll be waiting at arrivals." />
    </>
  );
}
