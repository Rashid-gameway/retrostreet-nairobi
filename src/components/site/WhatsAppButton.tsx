import { MessageCircle } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";

// Hides itself while any product grid is on screen so it never covers a product card
// (each card has its own Order on WhatsApp button).
export function WhatsAppButton() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const grids = document.querySelectorAll("[data-product-grid]");
    if (grids.length === 0) { setHidden(false); return; }
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setHidden(visible.size > 0);
    });
    grids.forEach((g) => io.observe(g));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Order on WhatsApp"
      className={`fixed bottom-4 right-4 z-50 flex size-12 items-center justify-center rounded-full bg-whatsapp text-snow shadow-lg transition-all hover:scale-105 ${hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"}`}>
      <MessageCircle className="size-6" />
    </a>
  );
}
