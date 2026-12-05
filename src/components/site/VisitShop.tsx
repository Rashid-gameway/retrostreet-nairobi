import { MapPin } from "lucide-react";

import { SITE } from "@/lib/site";
import { SocialRow } from "@/components/site/SocialLinks";

// "Visit our shop" band: sits directly above the footer on every page.
export function VisitShop() {
  return (
    <section className="border-t-4 border-ink bg-snow text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 text-center md:px-8 md:py-20">
        <h2 className="font-display text-4xl uppercase md:text-6xl">
          Visit Our <span className="text-brand">Shop</span>
        </h2>
        <p className="mt-3 text-lg font-bold uppercase tracking-wider md:text-2xl">
          RetroStreet - {SITE.address}
        </p>
        <a
          href={SITE.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-[60px] items-center justify-center gap-3 bg-brand px-8 py-4 font-display text-xl uppercase tracking-wider text-snow transition-colors hover:bg-brand/90 md:text-2xl"
        >
          <MapPin size={28} />
          Get Directions on Google Maps
        </a>
        <div className="mt-10">
          <SocialRow />
        </div>
      </div>
    </section>
  );
}
