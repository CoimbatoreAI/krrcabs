import { createFileRoute } from "@tanstack/react-router";
import { Building2, FileText, Users, ShieldCheck, Clock, Receipt } from "lucide-react";
import { CTABand, FaqSection, PageHero } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { faqSchema } from "@/lib/site";

const OFFERINGS = [
  { icon: Users, title: "Employee Transport", text: "Daily pickup and drop routes for shift teams across Chennai and OMR." },
  { icon: Building2, title: "Executive Travel", text: "Innova Crysta and Hycross for directors, clients and site visits." },
  { icon: Clock, title: "Monthly Rentals", text: "Dedicated car and chauffeur assigned to your office." },
  { icon: FileText, title: "GST Invoicing", text: "Compliant monthly invoices with trip-level detail." },
  { icon: ShieldCheck, title: "Vetted Drivers", text: "Background-verified chauffeurs with ID badges." },
  { icon: Receipt, title: "Consolidated Billing", text: "One settlement per month across all departments." },
];

const FAQS = [
  { q: "Do you provide GST invoices?", a: "Yes. We issue GST-compliant invoices monthly with a trip-level annexure for reconciliation." },
  { q: "Can we set up a monthly corporate account?", a: "Yes. We onboard companies with a simple agreement, agreed rate card and credit period." },
  { q: "Do you handle airport transfers for visiting clients?", a: "Yes, including flight tracking, meet & greet with a company name board and direct hotel drops." },
];

export const Route = createFileRoute("/corporate-travel")({
  head: () => ({
    meta: [
      { title: "Corporate Travel Chennai | Employee Transport — KRR CABS" },
      { name: "description", content: "Corporate cab services in Chennai — employee transport, executive travel, monthly rentals and GST-compliant billing." },
      { property: "og:title", content: "Corporate Travel Chennai — KRR CABS" },
      { property: "og:description", content: "Employee transport and executive travel for Chennai businesses with GST billing." },
      { property: "og:url", content: "/corporate-travel" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/corporate-travel" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) }],
  }),
  component: Corporate,
});

function Corporate() {
  return (
    <>
      <PageHero
        eyebrow="Corporate travel"
        title="Transport your team, billed cleanly"
        subtitle="Employee transport, executive cars and visiting-client transfers for Chennai companies — with one invoice at month end."
      />

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="What we handle" title="A full corporate mobility desk" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.05}>
                <div className="h-full rounded-3xl border border-border bg-card p-7 card-lift">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-navy">
                    <o.icon className="size-5 text-gold" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} />
      <CTABand title="Set up a corporate account" subtitle="Share your routes and headcount — we'll send a rate card the same day." />
    </>
  );
}
