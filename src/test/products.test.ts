import { describe, expect, it } from "vitest";

import { PRODUCTS, byCategory } from "@/lib/products";

// The owner's category filter rules: each category page shows exactly their real
// products, and the new drops line up after the existing jerseys.
describe("Category filter", () => {
  it("shows only the jackets collection under Jackets", () => {
    expect(byCategory("jackets").map((p) => p.name)).toEqual(["RETRO JACKETS COLLECTION"]);
  });

  it("shows both cap collections under Caps", () => {
    expect(byCategory("caps").map((p) => p.name)).toEqual([
      "RETRO CAPS COLLECTION",
      "RETRO FITTED CAPS COLLECTION",
    ]);
  });

  it("shows the three shoe pairs under Shoes", () => {
    expect(byCategory("shoes").map((p) => p.name)).toEqual([
      "NIKE ZOOM RUNNERS",
      "NIKE AIR MAX 90",
      "ADIDAS SAMBA OG MAROON",
    ]);
  });

  it("shows only jerseys under Jerseys", () => {
    const jerseys = byCategory("jerseys");
    expect(jerseys).toHaveLength(7);
    expect(jerseys.every((p) => p.category === "jerseys")).toBe(true);
    expect(jerseys[6]?.name).toBe("INTER MILAN ADRIANO 10 RETRO JERSEY");
  });

  it("puts the Adriano jersey last among jerseys, then the other new drops", () => {
    const featured = PRODUCTS.filter((p) => p.featured).map((p) => p.name);
    expect(featured.slice(0, 6)).toEqual([
      "New Season Jerseys",
      "Quality Jersey",
      "Quality Jersey",
      "Quality Jersey",
      "Quality Jersey",
      "Quality Jersey",
    ]);
    expect(featured.slice(6)).toEqual([
      "INTER MILAN ADRIANO 10 RETRO JERSEY",
      "RETRO JACKETS COLLECTION",
      "RETRO CAPS COLLECTION",
      "RETRO FITTED CAPS COLLECTION",
      "NIKE ZOOM RUNNERS",
      "NIKE AIR MAX 90",
      "ADIDAS SAMBA OG MAROON",
    ]);
  });
});

describe("New product details", () => {
  const find = (id: string) => PRODUCTS.find((p) => p.id === id);

  it("prices and badges the six new products", () => {
    expect(find("retro-jackets-collection")).toMatchObject({ price: 5500, badge: "RETRO" });
    expect(find("retro-caps-collection")).toMatchObject({ price: 2000, badge: "RETRO" });
    expect(find("retro-fitted-caps-collection")).toMatchObject({ price: 2500, badge: "RETRO" });
    expect(find("nike-zoom-runners")).toMatchObject({ price: 3500, badge: "NEW SEASON" });
    expect(find("nike-air-max-90")).toMatchObject({ price: 6000, badge: "BEST SELLER" });
    expect(find("adidas-samba-og-maroon")).toMatchObject({ price: 5500, badge: "BEST SELLER" });
  });

  it("gives every new product its own photo", () => {
    const images = PRODUCTS.slice(7, 13).map((p) => p.image);
    expect(new Set(images).size).toBe(6);
    expect(images.every((i) => i.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });
});

// The owner fixed the Inter Milan Adriano jersey's WhatsApp wording; every
// other product keeps the standard one.
describe("Order wording", () => {
  it("gives only the Inter Milan Adriano jersey its own WhatsApp message", () => {
    expect(PRODUCTS.filter((p) => p.orderMessage !== undefined).map((p) => p.id)).toEqual([
      "inter-milan-adriano-10",
    ]);
  });
});

describe("Inter Milan Adriano 10 jersey", () => {
  const adriano = PRODUCTS.find((p) => p.id === "inter-milan-adriano-10");

  it("is a jersey priced at KSH 3,900 with no badge", () => {
    expect(adriano).toMatchObject({
      name: "INTER MILAN ADRIANO 10 RETRO JERSEY",
      price: 3900,
      category: "jerseys",
    });
    expect(adriano?.badge).toBeUndefined();
  });

  it("sits immediately after the last jersey and immediately before Jackets", () => {
    const names = PRODUCTS.map((p) => p.id);
    expect(names[6]).toBe("inter-milan-adriano-10");
    expect(names[5]).toBe("quality-jersey-5");
    expect(names[7]).toBe("retro-jackets-collection");
  });

  it("sends the owner's exact WhatsApp message", () => {
    expect(adriano?.orderMessage).toBe(
      "Hi RetroStreet, I want INTER MILAN ADRIANO 10 RETRO JERSEY - KSH 3,900",
    );
  });

  it("uses the uploaded photo", () => {
    expect(adriano?.image.startsWith("/__l5e/assets-v1/")).toBe(true);
  });
});
