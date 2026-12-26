import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ArrowRight,
  Briefcase,
  Clock,
  FileText,
  HeartHandshake,
  Headset,
  IndianRupee,
  MapPin,
  Navigation,
  Plane,
  Repeat,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
  Gauge,
  Play,
  Facebook,
  Instagram,
  Twitter,
  ArrowUp,
  ArrowDown,
  Star,
  Search,
  Calendar,
  Heart,
} from "lucide-react";
import heroCab from "@/assets/hero-cab.jpg";
import heroVideo from "@/assets/video edit.mp4";
import templeImg from "@/assets/temple.jpg";
import mamallapuram from "@/assets/mamallapuram.jpg";
import crystaImg from "@/assets/crysta.jpg";
import aurovilleImg from "@/assets/Auroville.jpg";
import {
  CTABand,
  CallButton,
  FareCalculator,
  FaqSection,
  InstagramReels,
  ReviewsSlider,
  WhatsAppButton,
} from "@/components/site/blocks";
import { Counter, Reveal, SectionHeading, ZoomReveal } from "@/components/site/motion";
import {
  DESTINATIONS,
  ROUTES,
  SERVICES,
  TEMPLE_TOURS,
  WHY_US,
  faqSchema,
  waLink,
} from "@/lib/site";

const HOME_FAQS = [
  {
    q: "How do I book a cab with KRR CABS Chennai?",
    a: "Call 7550197520 or 9962966346, or message us on WhatsApp with your pickup point, drop point, date and time. We confirm the vehicle and a fixed fare within minutes.",
  },
  {
    q: "Do you provide airport pickups at night?",
    a: "Yes, we operate 24/7. We track your flight number and adjust the pickup automatically if the flight is delayed.",
  },
  {
    q: "Are toll and driver bata included in the fare?",
    a: "Driver bata is included in the quote we share. Toll, permit and parking are billed at actuals with receipts.",
  },
  {
    q: "Which vehicles are available?",
    a: "Premium sedans (Dzire, Etios, Amaze), SUVs (Innova, Innova Crysta, Carens, Ertiga, Hycross) and tempo travellers from 12 to 35 seats.",
  },
  {
    q: "Do you offer outstation one way taxi from Chennai?",
    a: "Yes. On one way trips to Bangalore, Pondicherry, Tirupati, Salem, Coimbatore, Madurai and more, you pay only for the distance you travel.",
  },
];

const ICONS = {
  MapPin,
  Plane,
  Route: RouteIcon,
  ArrowRight,
  Repeat,
  Briefcase,
  HeartHandshake,
  Sparkles,
  Headset,
  ShieldCheck,
  IndianRupee,
  Navigation,
  Clock,
  Users,
  FileText,
} as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KRR CABS Chennai | Trusted Taxi, Airport & Outstation Cab Service" },
      {
        name: "description",
        content:
          "Chennai's premium taxi service with 15+ years experience. Airport transfers, outstation trips, temple tours and corporate travel. Book on WhatsApp 24/7.",
      },
      { property: "og:title", content: "KRR CABS Chennai | Trusted Chennai Cab Service" },
      {
        property: "og:description",
        content:
          "15+ years, 500+ happy customers, professional drivers and clean vehicles. Book your Chennai cab on WhatsApp.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(HOME_FAQS)) }],
  }),
  component: Home,
});

function Home() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const templeY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVideoPlaying(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-[#f8fafd] pt-28 lg:pt-36 pb-20 font-sans">
        {/* Mobile Background Image (Visible only on mobile/tablet) */}
        <div className="block lg:hidden w-full h-[350px] relative mb-10 mt-4 px-4 overflow-hidden">
          {isVideoPlaying ? (
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover rounded-[30px]"
            />
          ) : (
            <img src={heroCab} className="size-full object-cover rounded-[30px]" />
          )}
          <div className="absolute inset-x-4 inset-y-0 bg-blue-900/10 mix-blend-multiply rounded-[30px]" />
          <div className="absolute inset-x-4 inset-y-0 bg-gradient-to-t from-black/30 to-transparent rounded-[30px]" />
        </div>

        {/* Right Curved Image Container (Desktop Only) */}
        <div className="hidden lg:block absolute right-0 top-[110px] h-[600px] w-[50%] xl:w-[55%] 2xl:h-[800px] overflow-hidden rounded-tl-[80px] rounded-bl-[200px] 2xl:rounded-bl-[250px] z-0 shadow-[-20px_20px_60px_rgba(0,0,0,0.08)]">
          {isVideoPlaying ? (
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover object-center"
            />
          ) : (
            <img
              src={heroCab}
              alt="Outstation travel cab"
              className="size-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
        </div>

        {/* Floating Top Right Card (Desktop Only) */}
        <div className="hidden lg:flex absolute right-10 top-[150px] xl:right-24 bg-white/95 backdrop-blur-md p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] z-20 w-[180px] flex-col items-center">
          <div className="flex -space-x-3 mb-3">
            <div className="size-[42px] rounded-full bg-gray-100 border-[3px] border-white flex items-center justify-center text-gray-400 shadow-sm">
              <Users size={20} />
            </div>
            <div className="size-[42px] rounded-full bg-blue-100 border-[3px] border-white flex items-center justify-center text-blue-500 shadow-sm">
              <Users size={20} />
            </div>
            <div className="size-[42px] rounded-full bg-blue-600 border-[3px] border-white flex items-center justify-center text-white text-[11px] font-bold shadow-sm">
              18K+
            </div>
          </div>
          <p className="text-[13px] font-bold text-gray-800 text-center leading-tight">
            Happy Travellers
          </p>
          <p className="text-[10px] font-medium text-gray-500 mt-1">Booked with us</p>
        </div>

        <div className="relative z-10 mx-auto max-w-[1300px] px-6 lg:px-12 flex flex-col">
          {/* Left Text block */}
          <div className="w-full lg:w-[50%] xl:w-[45%] pt-4 lg:pt-16 xl:pt-24">
            <p className="text-blue-600 text-[11px] lg:text-xs font-bold tracking-[0.2em] relative uppercase mb-6 flex items-center gap-2">
              EXPLORE. TRAVEL. DISCOVER. 🚖
            </p>
            <h1 className="text-[48px] sm:text-[55px] md:text-[65px] lg:text-[65px] xl:text-[75px] font-serif text-[#0f172a] leading-[1.05] tracking-tight">
              Your Trusted Ride,
              <br /> <span className="text-blue-600 italic">Every Mile & Smile.</span>
            </h1>
            <p className="text-gray-500 mt-6 max-w-[400px] text-sm lg:text-[15px] leading-relaxed font-medium">
              Find the best outstation cabs, premium tours, and unforgettable experiences across
              South India with KRR CABS.
            </p>

            <div className="mt-10 flex items-center gap-6">
              <button className="group bg-blue-600 hover:bg-blue-700 text-white rounded-full pl-8 pr-3 py-3 text-[15px] font-semibold flex items-center gap-4 transition-all shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.4)]">
                Start Exploring
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm transition-transform group-hover:translate-x-1">
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </span>
              </button>
            </div>
            {/* Watch Video Circular floating button over the image boundary */}
            {!isVideoPlaying && (
              <div className="absolute right-[5%] lg:left-[55%] top-[150px] lg:top-[300px] xl:top-[380px] flex flex-col items-center justify-center lg:-ml-10 xl:-ml-20">
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className="flex size-[60px] lg:size-[90px] items-center justify-center rounded-full bg-white/40 backdrop-blur-md relative group"
                >
                  <div
                    className="absolute -inset-2 border border-white/50 rounded-full animate-[spin_12s_linear_infinite]"
                    style={{ borderStyle: "dashed" }}
                  ></div>
                  <div className="flex size-[40px] lg:size-[60px] items-center justify-center rounded-full bg-white text-blue-600 shadow-xl group-hover:scale-105 transition-transform cursor-pointer">
                    <Play className="size-[14px] lg:size-[20px] fill-current ml-0.5 lg:ml-1" />
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Floating Search Bar */}
          <div className="mt-16 lg:mt-32 xl:mt-40 w-full lg:max-w-4xl bg-white rounded-[2rem] lg:rounded-[3rem] p-3 shadow-[0_30px_60px_rgba(0,0,0,0.06)] flex flex-col md:flex-row items-center justify-between gap-1 md:gap-4 border border-gray-100 relative z-40">
            {/* Location */}
            <div className="flex items-center gap-3 md:px-6 py-2 w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 cursor-text group">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-focus-within:bg-blue-100 transition-colors">
                <MapPin className="size-5" />
              </div>
              <div className="flex flex-col flex-1 justify-center relative top-[2px]">
                <input
                  type="text"
                  placeholder="Search destinations"
                  className="w-full text-[15px] font-bold text-gray-900 bg-transparent outline-none placeholder:text-gray-400 placeholder:font-medium placeholder:text-xs"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="flex items-center gap-3 md:px-6 py-2 w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 cursor-text group">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-focus-within:bg-blue-100 transition-colors">
                <Calendar className="size-5" />
              </div>
              <div className="flex flex-col flex-1 justify-center relative top-[2px]">
                <input
                  type="text"
                  placeholder="Add dates (e.g., Oct 12)"
                  className="w-full text-[15px] font-bold text-gray-900 bg-transparent outline-none placeholder:text-gray-400 placeholder:font-medium placeholder:text-xs"
                />
              </div>
            </div>

            {/* Vehicle/Travellers */}
            <div className="flex items-center gap-3 md:pl-6 md:pr-2 py-2 w-full md:w-1/3 cursor-text group justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-focus-within:bg-blue-100 transition-colors">
                  <Users className="size-5" />
                </div>
                <div className="flex flex-col flex-1 justify-center relative top-[2px]">
                  <input
                    type="number"
                    min="1"
                    max="15"
                    placeholder="Add passengers"
                    className="w-full text-[15px] font-bold text-gray-900 bg-transparent outline-none placeholder:text-gray-400 placeholder:font-medium placeholder:text-xs"
                  />
                </div>
              </div>

              {/* Search Btn */}
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-[54px] shrink-0 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-[#3b82f6]/30 shadow-lg transition-transform hover:scale-105"
              >
                <Search className="size-5" strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Promos & Features */}
        <div className="relative z-10 mx-auto max-w-[1300px] px-6 lg:px-12 mt-16 xl:mt-24 flex flex-col xl:flex-row gap-10">
          {/* Left: Offer banner & stats */}
          <div className="w-full xl:w-[40%] flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.1)] h-[240px] flex flex-col justify-center">
              <img
                src={templeImg}
                className="absolute inset-0 size-full object-cover"
                alt="Highlight Destination"
              />
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-[2rem] p-6 py-7 shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-gray-100">
              <div className="flex flex-col items-center gap-2 w-[30%]">
                <div className="flex size-[42px] items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <MapPin size={18} />
                </div>
                <div className="text-center mt-1">
                  <p className="text-[16px] font-bold text-gray-900 leading-none">120+</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-1.5 uppercase tracking-wide">
                    Destinations
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2 w-[30%] border-x border-gray-100">
                <div className="flex size-[42px] items-center justify-center rounded-full bg-green-50 text-green-600">
                  <Briefcase size={18} />
                </div>
                <div className="text-center mt-1">
                  <p className="text-[16px] font-bold text-gray-900 leading-none">2000+</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-1.5 uppercase tracking-wide">
                    Experiences
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2 w-[30%]">
                <div className="flex size-[42px] items-center justify-center rounded-full bg-orange-50 text-orange-500">
                  <Users size={18} />
                </div>
                <div className="text-center mt-1">
                  <p className="text-[16px] font-bold text-gray-900 leading-none">18K+</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-1.5 uppercase tracking-wide">
                    Travellers
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Featured Destinations Carousel */}
          <div className="w-full xl:w-[60%] flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6 pl-2 pr-2">
              <h3 className="text-xl font-bold text-gray-900">Featured destinations</h3>
              <a
                href="#"
                className="flex items-center gap-1 text-[13px] font-bold text-blue-600 hover:text-blue-700"
              >
                View all <ArrowRight size={14} />
              </a>
            </div>

            <div
              className="flex gap-4 lg:gap-5 overflow-x-auto pb-6 pt-1 hide-scrollbar pr-6"
              style={{ clipPath: "inset(-20px -20px -40px -20px)" }}
            >
              {/* Card 1 */}
              <div className="group relative h-[280px] lg:h-[310px] w-[190px] lg:w-[210px] shrink-0 overflow-hidden rounded-[2rem] shadow-[0_15px_30px_rgba(0,0,0,0.06)] cursor-pointer">
                <img
                  src={mamallapuram}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <button className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white opacity-80 hover:opacity-100 hover:bg-white hover:text-red-500 transition-all">
                  <Heart size={16} strokeWidth={2.5} />
                </button>
                <div className="absolute bottom-5 left-5 right-5">
                  <h4 className="text-[17px] font-bold text-white mb-2 leading-tight">
                    Mamalla <br />
                    Puram
                  </h4>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-gray-800 shadow-sm">
                      <Star size={10} className="text-yellow-500 fill-current" /> 4.8
                    </span>
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              <div className="group relative h-[280px] lg:h-[310px] w-[190px] lg:w-[210px] shrink-0 overflow-hidden rounded-[2rem] shadow-[0_15px_30px_rgba(0,0,0,0.06)] cursor-pointer">
                <img
                  src={templeImg}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <button className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white opacity-80 hover:opacity-100 hover:bg-white hover:text-red-500 transition-all">
                  <Heart size={16} strokeWidth={2.5} />
                </button>
                <div className="absolute bottom-5 left-5 right-5">
                  <h4 className="text-[17px] font-bold text-white mb-2 leading-tight">
                    Tirupati <br />
                    Darshan
                  </h4>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-gray-800 shadow-sm">
                      <Star size={10} className="text-yellow-500 fill-current" /> 4.7
                    </span>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="group relative h-[280px] lg:h-[310px] w-[190px] lg:w-[210px] shrink-0 overflow-hidden rounded-[2rem] shadow-[0_15px_30px_rgba(0,0,0,0.06)] cursor-pointer">
                <img
                  src={aurovilleImg}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <button className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white opacity-80 hover:opacity-100 hover:bg-white hover:text-red-500 transition-all">
                  <Heart size={16} strokeWidth={2.5} />
                </button>
                <div className="absolute bottom-5 left-5 right-5">
                  <h4 className="text-[17px] font-bold text-white mb-2 leading-tight">
                    Pondicherry <br />
                    Weekend
                  </h4>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-gray-800 shadow-sm">
                      <Star size={10} className="text-yellow-500 fill-current" /> 4.9
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="bg-blue-600 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 lg:grid-cols-4 [&_.text-gray-900]:text-white [&_.text-gray-400]:text-blue-200">
          <Counter value={15} label="Years Experience" />
          <Counter value={500} label="Satisfied Customers" />
          <Counter value={1000} label="Trips Completed" />
          <Counter value={5000} label="Website Visitors" />
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="What we do"
            title="Travel services built around you"
            subtitle="From a quick city drop to a ten-day South India circuit — one operator, one standard of service."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon as keyof typeof ICONS];
              return (
                <Reveal key={s.title} delay={i * 0.05}>
                  <Link
                    to={s.to}
                    className="group block h-full rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] p-7 transition-all duration-300"
                  >
                    <span className="flex size-13 items-center justify-center rounded-2xl bg-blue-50 p-3.5 transition-colors group-hover:bg-blue-600">
                      <Icon className="size-6 text-blue-600 transition-colors group-hover:text-white" />
                    </span>
                    <h3 className="mt-5 font-heading text-lg font-semibold text-gray-900">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{s.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-blue-600 uppercase">
                      Explore{" "}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR ROUTES + FARE CALCULATOR */}
      <section className="bg-[#f8fafd] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Popular routes"
                title="Outstation routes we drive every day"
                subtitle="Distances and travel times from central Chennai. Tap a route for fares and details."
              />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {ROUTES.map((r, i) => (
                  <Reveal key={r.to} delay={i * 0.03}>
                    <div className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm hover:shadow-[0_15px_30px_rgba(0,0,0,0.05)] transition-all cursor-pointer">
                      <div>
                        <p className="font-heading text-sm font-semibold text-gray-900">
                          Chennai <span className="text-blue-500">→</span> {r.to}
                        </p>
                        <p className="mt-1 flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Gauge className="size-3.5" /> {r.km} km
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3.5" /> {r.hrs}
                          </span>
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-blue-600 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:sticky lg:top-32 lg:self-start">
              <FareCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLE TOURS — parallax + glassmorphism */}
      <section ref={parallaxRef} className="relative overflow-hidden bg-[#f8fafd] py-28">
        <motion.img
          src={templeImg}
          alt="South Indian temple gopuram at sunrise"
          loading="lazy"
          width={1600}
          height={1000}
          style={{ y: templeY }}
          className="absolute inset-0 size-[124%] object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafd] via-white/80 to-[#f8fafd]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="font-display text-[11px] font-bold tracking-[0.2em] uppercase text-blue-600 mb-3">
              Divine journeys
            </p>
            <h2 className="font-heading text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Temple tour packages from Chennai
            </h2>
            <p className="mt-4 text-base text-gray-500 max-w-2xl mx-auto font-medium">
              Chauffeurs who know darshan timings, queue routines and the best route for elders.
            </p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLE_TOURS.map((t, i) => (
              <ZoomReveal key={t.name} delay={i * 0.04}>
                <div className="h-full rounded-3xl bg-white/70 backdrop-blur-md border border-white p-6 shadow-[0_15px_30px_rgba(0,0,0,0.03)] transition-transform duration-500 hover:-translate-y-2">
                  <h3 className="font-heading text-lg font-bold text-gray-900">{t.name}</h3>
                  <p className="mt-2 text-sm text-gray-600 font-medium">{t.note}</p>
                </div>
              </ZoomReveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/temple-tours"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-7 py-3.5 font-display text-sm font-bold text-white shadow-[#3b82f6]/30 shadow-lg transition-transform hover:scale-[1.04]"
            >
              View all temple tours <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TOUR PACKAGES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Tour packages"
            title="Destinations our guests love"
            subtitle="Beaches, heritage sites, wildlife and hill stations — planned end to end with your own chauffeur."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.04}>
                <article className="group relative h-72 overflow-hidden rounded-3xl shadow-[0_15px_30px_rgba(0,0,0,0.08)] cursor-pointer">
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                    <h3 className="font-heading text-xl font-bold text-white">{d.name}</h3>
                    <p className="mt-1 text-sm font-medium text-white/90">{d.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-[#f8fafd] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <ZoomReveal>
              <div className="overflow-hidden rounded-[2rem] bg-blue-600 p-8 shadow-[0_20px_50px_rgba(37,99,235,0.25)]">
                <img
                  src={crystaImg}
                  alt="Innova Crysta from the KRR CABS fleet"
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="w-full rounded-2xl object-cover"
                />
                <p className="mt-6 font-display text-sm font-bold tracking-[0.2em] text-blue-200 uppercase">
                  Flagship vehicle
                </p>
                <p className="mt-2 text-white font-medium">
                  The Innova Crysta — our most requested car for family tours, temple circuits and
                  executive airport transfers.
                </p>
              </div>
            </ZoomReveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Why choose us"
                title="Why 500+ Chennai families choose KRR CABS"
              />
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {WHY_US.map((w, i) => {
                  const Icon = ICONS[w.icon as keyof typeof ICONS];
                  return (
                    <Reveal key={w.title} delay={i * 0.04}>
                      <div className="flex gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-gray-100 hover:shadow-sm cursor-pointer">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                          <Icon className="size-5 text-blue-600" />
                        </span>
                        <div>
                          <h3 className="font-heading text-sm font-bold text-gray-900">
                            {w.title}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500 font-medium leading-relaxed">
                            {w.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSlider />
      <InstagramReels />
      <FaqSection faqs={HOME_FAQS} />
      <CTABand />
    </>
  );
}
