import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X, MessageCircle, Car } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { NAV, SITE, telLink, waLink } from "@/lib/site";
import logoUrl from "@/assets/logo.png";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      {/* Top Bar - hides on scroll */}
      <div
        className={`hidden md:block transition-all duration-500 overflow-hidden ${
          scrolled
            ? "h-0 opacity-0"
            : "h-7 opacity-100 bg-white/60 backdrop-blur-md border-b border-gray-200/50"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 lg:px-10 py-1 text-[10px] font-bold tracking-widest uppercase text-gray-500">
          <p>{SITE.address}</p>
          <div className="flex items-center gap-7">
            <a href={telLink(SITE.phones[0])} className="hover:text-gray-900 transition-colors">
              +91 {SITE.phones[0]}
            </a>
            <a href={telLink(SITE.phones[1])} className="hover:text-gray-900 transition-colors">
              +91 {SITE.phones[1]}
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-gray-900 transition-colors">
              {SITE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`transition-all duration-500 bg-white/95 backdrop-blur-3xl ${
          scrolled
            ? "shadow-[0_10px_20px_rgba(0,0,0,0.04)] border-b border-gray-100 py-2.5"
            : "py-3 lg:py-4 border-b border-transparent lg:border-gray-100/50"
        }`}
      >
        <div
          className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-10 relative"
          ref={menuRef}
        >
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center group">
            <img 
              src={logoUrl} 
              alt="KRR CABS Chennai Logo" 
              className="h-10 lg:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex flex-1 justify-center items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeProps={{ className: "text-blue-600 font-bold bg-blue-50" }}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2 lg:gap-3">
            <a
              href={telLink()}
              className="hidden md:flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-[10px] font-bold uppercase tracking-wide text-gray-700 transition-colors hover:bg-gray-50 hover:border-gray-300 bg-white/50 backdrop-blur-md"
            >
              <Phone className="size-3.5" strokeWidth={2.5} /> {SITE.phones[0]}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 lg:gap-2 rounded-full bg-blue-600 px-4 lg:px-5 py-2.5 outline outline-2 outline-offset-1 outline-blue-600/30 text-[10px] md:text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_5px_15px_rgba(37,99,235,0.25)] transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="size-3.5 lg:size-4" strokeWidth={2.5} /> Book Now
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className={`xl:hidden inline-flex size-10 lg:size-11 items-center justify-center rounded-full transition-colors ${open ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              {open ? <X className="size-4 lg:size-5" /> : <Menu className="size-4 lg:size-5" />}
            </button>
          </div>

          {/* Unified Dropdown Menu (Mobile + Tablet) */}
          {open ? (
            <nav className="absolute inset-x-4 md:inset-auto md:right-6 lg:right-10 top-[110%] md:w-[450px] rounded-[2rem] border border-gray-100 bg-white/95 backdrop-blur-2xl p-4 lg:p-6 shadow-2xl z-50 animate-in fade-in slide-in-from-top-4 duration-300 xl:hidden">
              <div className="grid gap-2 grid-cols-2">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    activeProps={{ className: "bg-blue-50 text-blue-600 font-bold shadow-sm" }}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 xl:py-4 text-[11px] lg:text-xs font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Extra contact options shown tightly at bottom for extra convenience */}
              <div className="mt-4 flex flex-col md:flex-row gap-3 border-t border-gray-100 pt-5">
                <a
                  href={telLink()}
                  onClick={() => setOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 px-4 py-3.5 text-[11px] font-bold uppercase tracking-widest text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <Phone className="size-4" /> Call Us
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  onClick={() => setOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 px-4 py-3.5 text-[11px] font-bold uppercase tracking-widest text-gray-700 transition-colors hover:bg-gray-50 hidden md:flex"
                >
                  Email Us
                </a>
              </div>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
