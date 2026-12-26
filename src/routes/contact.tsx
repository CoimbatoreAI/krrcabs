import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { PageHero } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { SITE, telLink, waLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact KRR CABS Chennai | Call 7550197520" },
      { name: "description", content: "Contact KRR CABS Chennai at No.I-52 Anderson Road, Thousand Lights. Call 7550197520 or 9962966346, or book instantly on WhatsApp." },
      { property: "og:title", content: "Contact KRR CABS Chennai" },
      { property: "og:description", content: "Call, email or WhatsApp KRR CABS Chennai — available 24/7 for bookings." },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", trip: "", message: "" });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi KRR CABS,%0AName: ${form.name}%0APhone: ${form.phone}%0ATrip: ${form.trip}%0ADetails: ${form.message}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank", "noopener");
  };

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-gold";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our booking desk"
        subtitle="Available 24/7 by phone and WhatsApp. Emergency travel? Call us — we answer at any hour."
      />

      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5">
            {SITE.phones.map((p) => (
              <Reveal key={p}>
                <a href={telLink(p)} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6 card-lift">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-navy">
                    <Phone className="size-5 text-gold" />
                  </span>
                  <div>
                    <p className="text-xs tracking-widest text-muted-foreground uppercase">Call us</p>
                    <p className="font-heading text-lg font-semibold">+91 {p}</p>
                  </div>
                </a>
              </Reveal>
            ))}
            <Reveal>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6 card-lift">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-navy">
                  <Mail className="size-5 text-gold" />
                </span>
                <div>
                  <p className="text-xs tracking-widest text-muted-foreground uppercase">Email</p>
                  <p className="font-heading text-base font-semibold break-all">{SITE.email}</p>
                </div>
              </a>
            </Reveal>
            <Reveal>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-navy">
                  <MapPin className="size-5 text-gold" />
                </span>
                <div>
                  <p className="text-xs tracking-widest text-muted-foreground uppercase">Office</p>
                  <p className="mt-1 font-medium">{SITE.address}</p>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-whatsapp px-6 py-4 font-display text-sm font-bold text-whatsapp-foreground shadow-gold transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="size-5" /> Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal>
            <form onSubmit={send} className="rounded-[2rem] border border-border bg-card p-8 shadow-luxe">
              <p className="eyebrow">Booking enquiry</p>
              <h2 className="mt-3 font-heading text-2xl font-bold">Request a callback</h2>
              <div className="mt-7 space-y-4">
                <input required placeholder="Your name" aria-label="Your name" className={field}
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input required placeholder="Phone number" aria-label="Phone number" className={field}
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input placeholder="Trip — e.g. Chennai to Tirupati, 12 Mar" aria-label="Trip" className={field}
                  value={form.trip} onChange={(e) => setForm({ ...form, trip: e.target.value })} />
                <textarea rows={4} placeholder="Pickup point, passengers, vehicle preference" aria-label="Message" className={field}
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-gold py-4 font-display text-sm font-bold text-gold-foreground shadow-gold transition-transform hover:scale-[1.02]">
                  <Send className="size-4" /> Send on WhatsApp
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Find us" title="Thousand Lights, Chennai" />
          <Reveal className="mt-12 overflow-hidden rounded-[2rem] border border-border shadow-luxe">
            <iframe
              title="KRR CABS Chennai location map"
              src="https://www.google.com/maps?q=Anderson%20Road%2C%20Thousand%20Lights%2C%20Chennai%20600006&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full border-0"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
