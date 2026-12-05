import { describe, expect, it } from "vitest";

import { SITE, formatKsh, whatsappLink } from "@/lib/site";

// The WhatsApp ordering line is the shop's main sales channel: it must always
// point at the owner's real number, never a placeholder.
describe("Shop contact settings", () => {
  it("opens WhatsApp on the owner's number", () => {
    expect(SITE.whatsapp).toBe("254717303193");
    expect(whatsappLink()).toContain("https://wa.me/254717303193?text=");
  });

  it("keeps the customer's message attached to the link", () => {
    expect(whatsappLink("Need size L")).toContain("text=Need%20size%20L");
  });

  it("prices in Kenyan shillings", () => {
    expect(formatKsh(4500)).toBe("KSH 4,500");
  });

  it("gives directions to the physical shop", () => {
    expect(SITE.address).toBe("Suguta Center, Nairobi");
    expect(SITE.maps).toBe("https://maps.app.goo.gl/iW76urLSUSY4QKEYA?g_st=ic");
  });

  it("links straight to the Instagram profile", () => {
    expect(SITE.instagram.handle).toBe("@retrostreet.ke");
    expect(SITE.instagram.url).toBe("https://instagram.com/retrostreet.ke");
  });

  it("links straight to the TikTok profile", () => {
    expect(SITE.tiktok.handle).toBe("@retrostreetke");
    expect(SITE.tiktok.url).toBe("https://www.tiktok.com/@retrostreetke");
  });
});
