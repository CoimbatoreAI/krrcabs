import { Link } from "@tanstack/react-router";
import { Car, Mail, MapPin, Phone } from "lucide-react";
import { NAV, ROUTES, SITE, telLink } from "@/lib/site";
import logoUrl from "@/assets/logo.png";

const seoLinks = [
  { slug: "chennai-taxi-service", label: "Chennai Taxi Service" },
  { slug: "chennai-cab-service", label: "Chennai Cab Service" },
  { slug: "airport-taxi-chennai", label: "Airport Taxi Chennai" },
  { slug: "one-way-taxi-chennai", label: "One Way Taxi Chennai" },
  { slug: "outstation-cab-chennai", label: "Outstation Cab Chennai" },
  { slug: "chennai-to-bangalore-taxi", label: "Chennai to Bangalore Taxi" },
  { slug: "chennai-to-pondicherry-taxi", label: "Chennai to Pondicherry Taxi" },
  { slug: "chennai-to-tirupati-taxi", label: "Chennai to Tirupati Taxi" },
  { slug: "chennai-to-vellore-taxi", label: "Chennai to Vellore Taxi" },
  { slug: "chennai-to-coimbatore-taxi", label: "Chennai to Coimbatore Taxi" },
  { slug: "chennai-to-salem-taxi", label: "Chennai to Salem Taxi" },
  { slug: "chennai-to-madurai-taxi", label: "Chennai to Madurai Taxi" },
];

export function Footer() {
  return (
    <footer className="bg-white text-navy border-t border-border mt-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4">
        <div>
          <div className="flex items-center">
            <img src={logoUrl} alt="KRR CABS Chennai Logo" className="h-14 w-auto object-contain" />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Chennai's trusted taxi and tour operator for over {SITE.years} years — safe, reliable
            and affordable travel for families, tourists and corporates.
          </p>
          <div className="mt-6 space-y-3 text-sm text-navy/80">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              {SITE.address}
            </p>
            {SITE.phones.map((p) => (
              <a key={p} href={telLink(p)} className="flex gap-3 hover:text-gold transition-colors">
                <Phone className="size-4 shrink-0 text-gold" /> +91 {p}
              </a>
            ))}
            <a href={`mailto:${SITE.email}`} className="flex gap-3 hover:text-gold transition-colors">
              <Mail className="size-4 shrink-0 text-gold" /> {SITE.email}
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-[0.2em] text-navy uppercase">
            Pages
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-muted-foreground hover:text-gold transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-[0.2em] text-navy uppercase">
            Popular Routes
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {ROUTES.map((r) => (
              <li key={r.to} className="text-muted-foreground">
                Chennai → {r.to} · {r.km} km
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold tracking-[0.2em] text-navy uppercase">
            Taxi Services
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {seoLinks.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/taxi/$slug"
                  params={{ slug: s.slug }}
                  className="text-muted-foreground hover:text-gold transition-colors"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col items-center gap-2 text-center text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} KRR CABS Chennai. All rights reserved. · Emergency helpline:{" "}
            <a href={telLink()} className="text-gold font-semibold hover:underline">
              +91 {SITE.phones[0]}
            </a>
          </p>
          <p className="text-[10px] opacity-70">
            All images shown are for illustrative purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
