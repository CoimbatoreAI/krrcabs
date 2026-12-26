import { MessageCircle, Phone } from "lucide-react";
import { SITE, telLink, waLink } from "@/lib/site";

export function FloatingCTA() {
  return (
    <>
      <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-3 sm:bottom-8">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book on WhatsApp"
          className="group flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-gold transition-transform hover:scale-110"
        >
          <span className="absolute size-14 animate-ping rounded-full bg-whatsapp/40" />
          <MessageCircle className="relative size-6" />
        </a>
        <a
          href={telLink()}
          aria-label="Call now"
          className="flex size-14 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-gold transition-transform hover:scale-110"
        >
          <Phone className="size-6" />
        </a>
      </div>

      {/* Sticky mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur-xl sm:hidden">
        <a
          href={telLink()}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy py-3 text-sm font-semibold text-primary-foreground"
        >
          <Phone className="size-4" /> Call {SITE.phones[0]}
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-3 text-sm font-semibold text-whatsapp-foreground"
        >
          <MessageCircle className="size-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
