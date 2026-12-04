import { createFileRoute, Link } from "@tanstack/react-router";
import heroVideo from "@/assets/retrostreet_hero.mp4.asset.json";
import logo from "@/assets/retrostreet_logo.png.asset.json";
import { PRODUCTS } from "@/lib/products";
import { ProductGrid } from "@/components/site/ProductCard";
import jerseyImg from "@/assets/cat-jerseys.jpg.asset.json";
import jacketImg from "@/assets/cat-jackets.jpg.asset.json";
import shoesImg from "@/assets/cat-shoes.jpg.asset.json";
import capImg from "@/assets/cat-caps.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RETROSTREET | Wear the Game - Nairobi Streetwear" },
      { name: "description", content: "Retro football jerseys, jackets, gym wear, caps, shoes and socks in Nairobi." },
      { property: "og:title", content: "RETROSTREET | Wear the Game" },
      { property: "og:description", content: "Retro jerseys, jackets & streetwear - Nairobi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CATS = [
  { to: "/jerseys", label: "Jerseys", img: jerseyImg.url },
  { to: "/jackets", label: "Jackets", img: jacketImg.url },
  { to: "/shoes", label: "Shoes", img: shoesImg.url },
  { to: "/caps", label: "Caps", img: capImg.url },
] as const;

function Index() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  return (
    <>
      <section className="relative flex h-svh min-h-[600px] items-center justify-center overflow-hidden bg-ink text-snow">
        <video className="absolute inset-0 h-full w-full object-cover" src={heroVideo.url} autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <img src={logo.url} alt="RetroStreet logo" fetchPriority="high" className="h-40 w-auto shadow-2xl md:h-60" />
          <h1 className="mt-6 font-display text-6xl uppercase leading-none md:text-8xl">Wear the Game.</h1>
          <p className="mt-4 text-lg font-semibold md:text-xl">Retro Jerseys, Jackets &amp; Streetwear - Nairobi</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/jerseys" className="bg-brand px-8 py-4 font-bold uppercase tracking-widest text-snow hover:bg-brand/90">Shop Jerseys</Link>
            <Link to="/shop" className="border-2 border-snow px-8 py-4 font-bold uppercase tracking-widest text-snow hover:bg-snow hover:text-ink">View All</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <h2 className="font-display text-4xl uppercase md:text-5xl">Shop by <span className="text-brand">Category</span></h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {CATS.map((c) => (
            <Link key={c.to} to={c.to} className="group relative block overflow-hidden bg-ink">
              <img src={c.img} alt={c.label} loading="lazy" width={768} height={960} className="aspect-[4/5] w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-60" />
              <span className="absolute bottom-0 left-0 bg-brand px-4 py-2 font-display text-2xl uppercase text-snow">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl uppercase md:text-5xl">Featured <span className="text-brand">Drops</span></h2>
          <Link to="/shop" className="font-bold uppercase tracking-widest underline underline-offset-4 hover:text-brand">View all</Link>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Tap ADD TO CART to add to your basket, then Checkout on WhatsApp to order</p>
        <div className="mt-8"><ProductGrid products={featured} /></div>
      </section>

      <section className="bg-brand px-4 py-16 text-center text-snow">
        <p className="font-display text-4xl uppercase md:text-6xl">RetroStreet Nairobi</p>
        <p className="mt-2 text-lg font-bold uppercase tracking-[0.3em]">Original Retro Vibes</p>
      </section>
    </>
  );
}
