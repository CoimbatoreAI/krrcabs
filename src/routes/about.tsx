import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Target, Award, Users } from "lucide-react";
import { CTABand, PageHero } from "@/components/site/blocks";
import { Counter, Reveal, SectionHeading } from "@/components/site/motion";
import { SITE } from "@/lib/site";

const TIMELINE = [
  { year: "2010", title: "The first car", text: "KRR CABS begins with a single sedan serving Thousand Lights and central Chennai." },
  { year: "2013", title: "Airport desk", text: "Dedicated 24/7 airport transfer operations at Chennai International Airport." },
  { year: "2016", title: "Outstation network", text: "Regular routes to Bangalore, Tirupati, Pondicherry and across Tamil Nadu." },
  { year: "2019", title: "Temple tour division", text: "Curated pilgrimage circuits with drivers trained on darshan schedules." },
  { year: "2022", title: "Corporate contracts", text: "Employee transport and GST-compliant monthly billing for Chennai businesses." },
  { year: "2025", title: "Premium fleet", text: "Innova Crysta, Hycross, Urbania and luxury coaches added to the fleet." },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KRR CABS Chennai | 15 Years of Safe Travel" },
      {
        name: "description",
        content:
          "KRR CABS Chennai has delivered safe, reliable and affordable travel for 15 years from Thousand Lights, Chennai. Meet the team behind the fleet.",
      },
      { property: "og:title", content: "About KRR CABS Chennai" },
      {
        property: "og:description",
        content: "15 years of safe, reliable and affordable travel across Chennai and South India.",
      },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Fifteen years on Chennai's roads"
        subtitle="KRR CABS is a family-run travel operator from Thousand Lights, Chennai — built on punctual pickups, honest fares and drivers you'd trust with your parents."
      />

      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl">
              Safe, reliable and affordable travel
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We started in 2010 with one car and a simple promise: arrive on time, drive carefully
              and charge exactly what was quoted. Fifteen years later that promise still runs the
              business — most of our bookings come from customers who have travelled with us before
              or were recommended by someone who has.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every vehicle is serviced on schedule, sanitised before each trip and GPS-tracked.
              Every chauffeur is licensed, background-verified and briefed on your itinerary before
              pickup.
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-secondary p-5">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" />
              <p className="text-sm font-medium">{SITE.address}</p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: Award, title: "15 Years", text: "Serving Chennai since 2010" },
              { icon: Users, title: "500+ Clients", text: "Families, tourists, corporates" },
              { icon: Target, title: "1000+ Trips", text: "Completed across South India" },
              { icon: MapPin, title: "Thousand Lights", text: "Central Chennai base" },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card p-7 card-lift">
                  <c.icon className="size-6 text-gold" />
                  <h3 className="mt-4 font-heading text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-navy py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 lg:grid-cols-4">
          <Counter value={15} label="Years Experience" />
          <Counter value={500} label="Satisfied Customers" />
          <Counter value={1000} label="Trips Completed" />
          <Counter value={5000} label="Website Visitors" />
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="Our journey" title="How KRR CABS grew" />
          <div className="relative mt-14 border-l border-gold/30 pl-8">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.06}>
                <div className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[2.55rem] flex size-8 items-center justify-center rounded-full bg-gradient-gold text-[0.6rem] font-bold text-gold-foreground">
                    {t.year.slice(2)}
                  </span>
                  <p className="font-display text-xs font-bold tracking-[0.2em] text-gold uppercase">
                    {t.year}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
