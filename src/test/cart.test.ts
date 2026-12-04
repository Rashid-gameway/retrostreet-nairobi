import { describe, expect, it } from "vitest";
import { cartOrderMessage, cartTotal } from "@/lib/cart";
import { PRODUCTS } from "@/lib/products";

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
