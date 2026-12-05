import { Link } from "@tanstack/react-router";
import { Instagram, MapPin } from "lucide-react";

import { SITE } from "@/lib/site";
import { SocialRow } from "@/components/site/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t-4 border-brand bg-ink text-snow">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-3xl">RETRO<span className="text-brand">STREET</span></p>
          <p className="mt-2 text-snow/70">{SITE.city}</p>
          <a
            href={SITE.maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Google Maps: ${SITE.address}`}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-brand"
          >
            <MapPin size={22} />
            {SITE.address}
          </a>
        </div>
        <div className="flex flex-col gap-2 text-sm font-bold uppercase tracking-widest">
          <Link to="/shop" className="hover:text-brand">Shop</Link>
          <Link to="/jerseys" className="hover:text-brand">Jerseys</Link>
          <Link to="/jackets" className="hover:text-brand">Jackets</Link>
          <Link to="/contact" className="hover:text-brand">Contact</Link>
        </div>
        <p className="text-sm text-snow/60 md:text-right">© {new Date().getFullYear()} RetroStreet. Nairobi, Kenya.</p>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-12 md:px-8">
        <SocialRow tone="dark" />
      </div>
    </footer>
  );
}
