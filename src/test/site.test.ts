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
});
