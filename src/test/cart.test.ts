import { describe, expect, it } from "vitest";
import { cartOrderMessage, cartTotal, productOrderMessage } from "@/lib/cart";
import { PRODUCTS, type Product } from "@/lib/products";

describe("Cart WhatsApp checkout", () => {
  const items = PRODUCTS.slice(0, 2);
  it("totals the basket in KSH", () => {
    expect(cartTotal(items)).toBe(6500);
  });
  it("lists every item and the total in the order message", () => {
    const msg = cartOrderMessage(items);
    expect(msg).toContain("New Season Jerseys - KSH 3,500");
    expect(msg).toContain("Quality Jersey - KSH 3,000");
    expect(msg).toContain("Total: KSH 6,500");
  });
});

// A product can carry its own ORDER ON WHATSAPP wording; the rest keep the
// standard one. The Inter Milan Adriano jersey's wording is fixed by the owner.
describe("Single-product WhatsApp wording", () => {
  const adriano: Product = {
    id: "inter-milan-adriano-10",
    name: "INTER MILAN ADRIANO 10 RETRO JERSEY",
    price: 3900,
    category: "jerseys",
    image: "",
  };

  it("sends a product's own wording when it has one", () => {
    const p: Product = {
      ...adriano,
      orderMessage: "Hi RetroStreet, I want INTER MILAN ADRIANO 10 RETRO JERSEY - KSH 3,900",
    };
    expect(productOrderMessage(p)).toBe(
      "Hi RetroStreet, I want INTER MILAN ADRIANO 10 RETRO JERSEY - KSH 3,900",
    );
  });

  it("keeps the standard wording for products without their own", () => {
    expect(productOrderMessage(adriano)).toBe(
      "Hi RetroStreet, I'd like to order: INTER MILAN ADRIANO 10 RETRO JERSEY - KSH 3,900",
    );
  });
});
