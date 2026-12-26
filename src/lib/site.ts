import Yercaud from "@/assets/Yercaud.jpg";
import VandalurZoo from "@/assets/Vandalur Zoo.jpg";
import Ooty from "@/assets/Ooty.jpg";
import PichavaramMangroves from "@/assets/Pichavaram Mangroves.jpg";
import MarinaBeach from "@/assets/MarinaBeach.jpg";
import mamallapuram from "@/assets/mamallapuram.jpg";
import Kodaikanal from "@/assets/Kodaikanal.jpg";
import GuindyNationalPark from "@/assets/Guindy National Park.jpg";
import EgmoreMuseum from "@/assets/Egmore Museum.jpg";
import Auroville from "@/assets/Auroville.jpg";
import crystaImg from "@/assets/crysta.jpg";
import forceUrbaniaImg from "@/assets/Force Urbania.jpg";
import hondaAmazeImg from "@/assets/Honda Amaze.jpg";
import kiaCarensImg from "@/assets/Kia Carens.jpg";
import luxuryCoachImg from "@/assets/Luxury Coach.jpg";
import marutiErtigaImg from "@/assets/Maruti Ertiga.jpg";
import miniCoachImg from "@/assets/Mini Coach.jpg";
import swiftDzireImg from "@/assets/Swift Dzire.jpg";
import tempoImg from "@/assets/Tempo.jpg";
import toyotaEtiosImg from "@/assets/Toyota Etios.jpg";
import toyotaHycrossImg from "@/assets/Toyota Hycross.jpg";
import toyotaInnovaImg from "@/assets/Toyota Innova.jpg";

export const SITE = {
  name: "KRR CABS Chennai",
  tagline: "Trusted Chennai Cab Service",
  phones: ["7550197520", "9962966346"],
  whatsapp: "917550197520",
  email: "maniva1975@gmail.com",
  address: "No.I-52 Anderson Road, Thousand Lights, Chennai - 600006",
  years: 15,
};

export const waLink = (msg = "Hi KRR CABS, I would like to book a cab.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = (n = SITE.phones[0]) => `tel:+91${n}`;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/local-cab-services", label: "Local Cabs" },
  { to: "/airport-transfers", label: "Airport" },
  { to: "/outstation-taxi", label: "Outstation" },
  { to: "/temple-tours", label: "Temple Tours" },
  { to: "/tourist-packages", label: "Tour Packages" },
  { to: "/corporate-travel", label: "Corporate" },
  { to: "/fleet", label: "Fleet" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    title: "Chennai Local Packages",
    desc: "8hrs/80km and 4hrs/40km city packages with courteous chauffeurs.",
    icon: "MapPin",
    to: "/local-cab-services",
  },
  {
    title: "Airport Transfers",
    desc: "Flight-tracked pickups and drops at Chennai International Airport.",
    icon: "Plane",
    to: "/airport-transfers",
  },
  {
    title: "Outstation Trips",
    desc: "Comfortable long-distance travel across Tamil Nadu and South India.",
    icon: "Route",
    to: "/outstation-taxi",
  },
  {
    title: "One Way Taxi",
    desc: "Pay only for the distance you travel. No return fare burden.",
    icon: "ArrowRight",
    to: "/outstation-taxi",
  },
  {
    title: "Round Trip Taxi",
    desc: "Multi-day round trips with driver bata and transparent billing.",
    icon: "Repeat",
    to: "/outstation-taxi",
  },
  {
    title: "Corporate Travel",
    desc: "Employee transport, monthly rentals and GST corporate billing.",
    icon: "Briefcase",
    to: "/corporate-travel",
  },
  {
    title: "Wedding Travel",
    desc: "Decorated cars and guest fleet coordination for the big day.",
    icon: "HeartHandshake",
    to: "/tourist-packages",
  },
  {
    title: "Custom Travel",
    desc: "Tell us the itinerary — we design the route, vehicle and fare.",
    icon: "Sparkles",
    to: "/contact",
  },
] as const;

export const ROUTES = [
  { to: "Bangalore", km: 350, hrs: "6h 30m", slug: "chennai-to-bangalore-taxi" },
  { to: "Salem", km: 340, hrs: "6h 00m", slug: "chennai-to-salem-taxi" },
  { to: "Coimbatore", km: 510, hrs: "8h 30m", slug: "chennai-to-coimbatore-taxi" },
  { to: "Madurai", km: 460, hrs: "8h 00m", slug: "chennai-to-madurai-taxi" },
  { to: "Trichy", km: 330, hrs: "5h 45m", slug: "chennai-to-trichy-taxi" },
  { to: "Pondicherry", km: 160, hrs: "3h 15m", slug: "chennai-to-pondicherry-taxi" },
  { to: "Rameswaram", km: 570, hrs: "9h 30m", slug: "chennai-to-rameswaram-taxi" },
  { to: "Kanyakumari", km: 700, hrs: "12h 00m", slug: "chennai-to-kanyakumari-taxi" },
  { to: "Tirupati", km: 135, hrs: "3h 00m", slug: "chennai-to-tirupati-taxi" },
  { to: "Vellore", km: 140, hrs: "2h 45m", slug: "chennai-to-vellore-taxi" },
];

export const TEMPLE_TOURS = [
  { name: "Thirumala Tirupati", note: "Overnight darshan trip · 135 km" },
  { name: "Kanchipuram Temple Tour", note: "Silk city temple circuit · 75 km" },
  { name: "Mahabalipuram Heritage Tour", note: "Shore temple & monuments · 55 km" },
  { name: "Periyapalayam Temple", note: "Bhavani Amman darshan · 45 km" },
  { name: "Seruvapuri Temple", note: "Balaji temple day trip · 50 km" },
  { name: "Thiruthani Murugan Temple", note: "Arupadai veedu · 85 km" },
  { name: "Chidambaram Temple", note: "Nataraja temple · 240 km" },
  { name: "Kumbakonam Temple Circuit", note: "Navagraha temples · 280 km" },
  { name: "Velankanni Tour", note: "Basilica pilgrimage · 320 km" },
  { name: "Nagore Dargah Tour", note: "Dargah & coastal route · 315 km" },
  { name: "Thiruvannamalai Tour", note: "Arunachalesvara temple darshan · 195 km" },
  { name: "Santhome Basilica Tour", note: "Chennai city pilgrimage · 12 km" },
];

export const DESTINATIONS = [
  { name: "Mamallapuram", note: "UNESCO shore temple & rock carvings", image: mamallapuram },
  { name: "Marina Beach", note: "World's second longest urban beach", image: MarinaBeach },
  { name: "Egmore Museum", note: "Bronze gallery & colonial architecture", image: EgmoreMuseum },
  { name: "Vandalur Zoo", note: "Arignar Anna Zoological Park safari", image: VandalurZoo },
  { name: "Guindy National Park", note: "Blackbuck & snake park in the city", image: GuindyNationalPark },
  { name: "Auroville", note: "Matrimandir & Pondicherry day trip", image: Auroville },
  { name: "Pichavaram Mangroves", note: "Backwater boat rides", image: PichavaramMangroves },
  { name: "Kodaikanal", note: "Princess of hill stations", image: Kodaikanal },
  { name: "Ooty", note: "Nilgiris tea gardens & toy train", image: Ooty },
  { name: "Yercaud", note: "Weekend hills near Salem", image: Yercaud },
];

export const FLEET = [
  {
    category: "Premium Sedan",
    image: "sedan",
    cars: [
      { name: "Honda Amaze", pax: 4, bags: 2, ac: "Dual AC", fuel: "Petrol", image: hondaAmazeImg },
      { name: "Toyota Etios", pax: 4, bags: 3, ac: "AC", fuel: "Diesel", image: toyotaEtiosImg },
      { name: "Swift Dzire", pax: 4, bags: 2, ac: "AC", fuel: "Diesel", image: swiftDzireImg },
    ],
  },
  {
    category: "SUV",
    image: "suv",
    cars: [
      { name: "Toyota Innova", pax: 7, bags: 4, ac: "Dual AC", fuel: "Diesel", image: toyotaInnovaImg },
      { name: "Innova Crysta", pax: 7, bags: 5, ac: "Climate AC", fuel: "Diesel", image: crystaImg },
      { name: "Kia Carens", pax: 6, bags: 3, ac: "Dual AC", fuel: "Petrol", image: kiaCarensImg },
      { name: "Maruti Ertiga", pax: 6, bags: 3, ac: "AC", fuel: "CNG", image: marutiErtigaImg },
      { name: "Toyota Hycross", pax: 7, bags: 5, ac: "Climate AC", fuel: "Hybrid", image: toyotaHycrossImg },
    ],
  },
  {
    category: "Tempo Traveller",
    image: "tempo",
    cars: [
      { name: "12 Seater Tempo", pax: 12, bags: 10, ac: "Roof AC", fuel: "Diesel", image: tempoImg },
      { name: "17 Seater Tempo", pax: 17, bags: 14, ac: "Roof AC", fuel: "Diesel", image: tempoImg },
      { name: "Force Urbania", pax: 13, bags: 12, ac: "Climate AC", fuel: "Diesel", image: forceUrbaniaImg },
      { name: "Mini Coach", pax: 21, bags: 18, ac: "Roof AC", fuel: "Diesel", image: miniCoachImg },
      { name: "Luxury Coach", pax: 35, bags: 30, ac: "Climate AC", fuel: "Diesel", image: luxuryCoachImg },
    ],
  },
];

export const WHY_US = [
  { title: "24/7 Customer Support", desc: "Call or WhatsApp any hour — we answer.", icon: "Headset" },
  { title: "Verified Drivers", desc: "Background-checked, licensed, well spoken.", icon: "ShieldCheck" },
  { title: "Transparent Pricing", desc: "Fare quoted upfront. No hidden charges.", icon: "IndianRupee" },
  { title: "GPS Tracking", desc: "Every trip live-tracked for your safety.", icon: "Navigation" },
  { title: "On-Time Pickup", desc: "Punctual doorstep arrival, every time.", icon: "Clock" },
  { title: "Clean Vehicles", desc: "Sanitised interiors before each trip.", icon: "Sparkles" },
  { title: "Safe Family Travel", desc: "Trusted by families for 15 years.", icon: "Users" },
  { title: "Corporate Billing", desc: "GST invoices and monthly settlements.", icon: "FileText" },
];

export const REVIEWS = [
  {
    name: "Ramesh Kumar",
    initials: "RK",
    rating: 5,
    text: "Booked an Innova Crysta for a Tirupati trip. Driver was punctual at 4 AM, car spotless, fare exactly as quoted. Best cab service in Chennai.",
  },
  {
    name: "Priya Venkatesh",
    initials: "PV",
    rating: 5,
    text: "Airport pickup at midnight with my parents. The driver tracked the delayed flight and waited without any extra fuss. Truly reliable.",
  },
  {
    name: "Arun Sekar",
    initials: "AS",
    rating: 5,
    text: "We use KRR CABS for our company's employee transport. Billing is clean, GST invoices on time, drivers are professional.",
  },
  {
    name: "Lakshmi Narayanan",
    initials: "LN",
    rating: 5,
    text: "Kumbakonam navagraha temple circuit over two days. Driver knew every temple timing. Felt safe throughout with family.",
  },
  {
    name: "Mohammed Irfan",
    initials: "MI",
    rating: 5,
    text: "One way Chennai to Bangalore at a fair price. Innova Crysta was well maintained and AC worked perfectly all the way.",
  },
  {
    name: "Divya Raghavan",
    initials: "DR",
    rating: 5,
    text: "Wedding guest transport for 40 people. Everything coordinated over WhatsApp. Zero stress on the function day.",
  },
  {
    name: "Verified Customer",
    initials: "VC",
    rating: 5,
    text: "I recently availed cab service from KRR Cab Service for my trip from Chennai to Mahabalipuram, and the experience was excellent. The driver was extremely professional, polite, and drove very safely throughout the journey. The car provided was top-notch - very clean, comfortable, and well-maintained. A special mention to the owner, Mr. Manivasakan, who was very courteous and ensured everything was perfectly arranged. The overall service was smooth, punctual, and hassle-free. Highly recommend KRR Cab Service for anyone looking for reliable and quality travel services in Chennai.",
  },
  {
    name: "Verified Customer",
    initials: "VC",
    rating: 5,
    text: "Yet again, I chose this cab service for my trip to India, and once again, they exceeded my expectations. This time, I travelled from Chennai to Kumbakoam, Tiruchendur, Thanjavur, and Chidambaram. Mr. Mani, the owner, personally drove us throughout the journey. Mr. Mani was patient, helpful, conscientious, and an extremely careful driver. As two ladies travelling together, we felt safe and well looked after at all times. Every evening, he would check in to make sure we were comfortable and ask what time we wanted to leave the next day. Without fail, he was always punctual and ready on time. His professionalism, kindness, and genuine care made our trip smooth, enjoyable, and stress-free. I highly recommend this cab service, especially Mr. Mani, to anyone looking for a reliable and trustworthy driver in South India. Thank you for making our journey such a pleasant one!",
  },
];

export const FARE_RATES = {
  sedan: { perKm: 14, base: 300, label: "Premium Sedan" },
  suv: { perKm: 19, base: 400, label: "SUV / Innova" },
  crysta: { perKm: 22, base: 500, label: "Innova Crysta" },
  tempo: { perKm: 26, base: 700, label: "Tempo Traveller" },
} as const;

export type SeoPage = {
  slug: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
};

const routeFaq = (dest: string, km: number, hrs: string) => [
  {
    q: `What is the taxi fare from Chennai to ${dest}?`,
    a: `Chennai to ${dest} is about ${km} km. We offer competitive one-way fares for Sedans and Innova Crysta, including driver bata. Call 7550197520 for an exact quote for your date and vehicle.`,
  },
  {
    q: `How long does the Chennai to ${dest} drive take?`,
    a: `The journey takes approximately ${hrs} with one short break, depending on traffic and pickup point in Chennai.`,
  },
  {
    q: `Do you offer one way taxi to ${dest}?`,
    a: `Yes. KRR CABS offers both one way and round trip taxi from Chennai to ${dest}, so you pay only for the distance you actually travel on one way bookings.`,
  },
  {
    q: `Is toll, parking and driver bata included?`,
    a: `Toll, permit and parking are billed at actuals. Driver bata is included in the quote we share upfront, so there are no surprises at the end of the trip.`,
  },
];

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "chennai-taxi-service",
    h1: "Chennai Taxi Service",
    title: "Chennai Taxi Service | 24/7 Cab Booking — KRR CABS",
    description:
      "Premium Chennai taxi service with 15+ years experience. Sedans, SUVs and tempo travellers for local, airport and outstation trips. Book on WhatsApp.",
    intro:
      "KRR CABS has run a dependable taxi service across Chennai for over 15 years — from Anna Nagar school runs to 4 AM airport departures. Clean vehicles, verified chauffeurs and a fare you agree on before the trip starts.",
    highlights: [
      "Doorstep pickup anywhere in Chennai and suburbs",
      "Hourly city packages, airport transfers and outstation trips",
      "Sedan, SUV, Innova Crysta and tempo traveller options",
      "24/7 phone and WhatsApp booking desk",
    ],
    faqs: [
      {
        q: "How do I book a taxi in Chennai with KRR CABS?",
        a: "Call 7550197520 or 9962966346, or send your pickup point, drop point and time on WhatsApp. You get the vehicle and fare confirmation within minutes.",
      },
      {
        q: "Do you provide taxis at short notice?",
        a: "Yes. We keep vehicles on standby across Chennai and can usually arrange a cab within 30–45 minutes inside the city.",
      },
      {
        q: "Which areas of Chennai do you cover?",
        a: "All of Chennai including T Nagar, Adyar, Velachery, OMR, Anna Nagar, Tambaram, Porur, Guindy, Thousand Lights and surrounding suburbs.",
      },
    ],
  },
  {
    slug: "chennai-cab-service",
    h1: "Chennai Cab Service",
    title: "Chennai Cab Service | Clean Cars, Fixed Fares — KRR CABS",
    description:
      "Reliable Chennai cab service for families, corporates and tourists. GPS-tracked cars, professional drivers and transparent fares. Call 7550197520.",
    intro:
      "A cab service built on repeat customers. Most of our Chennai bookings come from families and companies who have travelled with us for years — because the car arrives on time and the bill matches the quote.",
    highlights: [
      "Fixed, upfront fares with no surge pricing",
      "Sanitised vehicles and GPS-tracked journeys",
      "Monthly and corporate billing available",
      "Drivers fluent in Tamil, English and Hindi",
    ],
    faqs: [
      {
        q: "Is there surge pricing on Chennai cab bookings?",
        a: "No. We quote a fixed fare based on distance and vehicle type. It does not change with time of day or demand.",
      },
      {
        q: "Can I book a cab for a full day in Chennai?",
        a: "Yes, we offer 4hrs/40km and 8hrs/80km local packages, with extra hours and kilometres charged at a published rate.",
      },
    ],
  },
  {
    slug: "airport-taxi-chennai",
    h1: "Airport Taxi Chennai",
    title: "Airport Taxi Chennai | Flight-Tracked Pickup — KRR CABS",
    description:
      "Chennai airport taxi with flight tracking, meet & greet and 24/7 availability. Sedans and Innova Crysta for MAA terminal pickups and drops.",
    intro:
      "Chennai International Airport transfers, day or night. We track your flight number, adjust for delays and the chauffeur waits at arrivals with your name — no calls, no hunting for the car.",
    highlights: [
      "Free waiting time on tracked flight delays",
      "Meet & greet at Terminal 1 and Terminal 4 arrivals",
      "Extra luggage space in Innova Crysta and tempo",
      "Fixed airport fare quoted before boarding",
    ],
    faqs: [
      {
        q: "How much is an airport taxi in Chennai?",
        a: "We offer competitive rates for city drops based on your area and vehicle choice. We confirm the exact fare when you book.",
      },
      {
        q: "What if my flight is delayed?",
        a: "We track the flight number you share and reschedule the pickup automatically. Reasonable waiting time is included at no extra cost.",
      },
      {
        q: "Do you offer early morning airport pickups?",
        a: "Yes, we operate 24/7 including 2 AM and 4 AM departures, with a confirmation call the night before.",
      },
    ],
  },
  {
    slug: "one-way-taxi-chennai",
    h1: "One Way Taxi Chennai",
    title: "One Way Taxi Chennai | Pay Only One Side — KRR CABS",
    description:
      "One way taxi from Chennai to Bangalore, Pondicherry, Tirupati, Salem and more. Pay only for the distance you travel. Book on WhatsApp.",
    intro:
      "Travelling one direction only? Our one way taxi from Chennai charges you for the distance you actually cover, not the driver's return journey.",
    highlights: [
      "No return fare on popular one way corridors",
      "Sedan, SUV and Crysta available on all routes",
      "Toll and parking billed at actuals",
      "Doorstep pickup anywhere in Chennai",
    ],
    faqs: [
      {
        q: "Which routes have one way taxi from Chennai?",
        a: "Bangalore, Pondicherry, Tirupati, Vellore, Salem, Coimbatore, Madurai, Trichy and most Tamil Nadu towns.",
      },
      {
        q: "Is one way cheaper than round trip?",
        a: "For a single-direction journey, yes — you avoid paying for the empty return leg. For multi-day travel, a round trip package usually works out cheaper.",
      },
    ],
  },
  {
    slug: "outstation-cab-chennai",
    h1: "Outstation Cab Chennai",
    title: "Outstation Cab Chennai | Long Distance Taxi — KRR CABS",
    description:
      "Outstation cabs from Chennai for one way and round trips across Tamil Nadu, Karnataka, Kerala and Andhra. Experienced highway drivers.",
    intro:
      "Highway-experienced chauffeurs, well-serviced vehicles and clear per-kilometre pricing for outstation travel from Chennai — whether it's a single night or a ten-day South India circuit.",
    highlights: [
      "Round trip packages with 250 km/day minimum",
      "Multi-day tours across South India",
      "Driver bata included in the quoted fare",
      "Vehicles serviced before every long trip",
    ],
    faqs: [
      {
        q: "What is the minimum billing for outstation round trips?",
        a: "Round trips are billed at a minimum of 250 km per day plus driver bata. One way trips are billed on actual distance.",
      },
      {
        q: "Can the same driver stay for a multi-day tour?",
        a: "Yes. One chauffeur stays with you for the full itinerary so there are no handovers mid-trip.",
      },
    ],
  },
  ...ROUTES.map((r) => ({
    slug: r.slug,
    h1: `Chennai to ${r.to} Taxi`,
    title: `Chennai to ${r.to} Taxi | One Way & Round Trip — KRR CABS`,
    description: `Book a Chennai to ${r.to} taxi (${r.km} km, approx ${r.hrs}). Sedan, SUV and Innova Crysta with fixed fares and experienced drivers.`,
    intro: `Chennai to ${r.to} is roughly ${r.km} km and takes about ${r.hrs} of comfortable highway driving. KRR CABS runs this route daily with clean, well-serviced cars and chauffeurs who know every good stop along the way.`,
    highlights: [
      `${r.km} km · approximately ${r.hrs} travel time`,
      "One way and round trip options available",
      "Sedan, SUV, Innova Crysta and tempo traveller",
      "Fixed fare confirmed before the trip",
    ],
    faqs: routeFaq(r.to, r.km, r.hrs),
  })).filter((p) =>
    [
      "chennai-to-bangalore-taxi",
      "chennai-to-pondicherry-taxi",
      "chennai-to-tirupati-taxi",
      "chennai-to-vellore-taxi",
      "chennai-to-coimbatore-taxi",
      "chennai-to-salem-taxi",
      "chennai-to-madurai-taxi",
    ].includes(p.slug),
  ),
];

export const getSeoPage = (slug: string) => SEO_PAGES.find((p) => p.slug === slug);

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: SITE.name,
  image: "https://krrcabs.example/hero.jpg",
  telephone: `+91${SITE.phones[0]}`,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No.I-52 Anderson Road, Thousand Lights",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600006",
    addressCountry: "IN",
  },
  areaServed: "Chennai, Tamil Nadu",
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
  },
};

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
