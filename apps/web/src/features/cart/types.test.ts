import { describe, expect, it } from "vitest";
import type { CartResponse, Product } from "../../api";
import {
  createCartItemFromProduct,
  createEmptyCart,
  normalizeCartResponse,
} from "./types";

describe("cart type helpers", () => {
  it("creates an empty cart shape", () => {
    expect(createEmptyCart()).toEqual({
      items: [],
      subtotal: 0,
      shipping: 0,
      tax: 0,
      discount: 0,
      total: 0,
    });
  });

  it("creates cart item from product defaults", () => {
    const product: Product = {
      id: 2,
      price: 2_500_000,
      name: "Syltherine",
      images: ["/images/product/product-01.png"],
    };

    expect(createCartItemFromProduct(product, 3)).toEqual({
      productId: 2,
      title: "Syltherine",
      price: 2_500_000,
      quantity: 3,
      thumbnail: "/images/product/product-01.png",
      subtotal: 7_500_000,
    });
  });

  it("normalizes wrapped and direct cart response with computed totals", () => {
    const response: CartResponse = {
      cart: {
        items: [
          {
            productId: 1,
            price: 100,
            quantity: 2,
            title: "Lamp",
          },
        ],
        total: 0,
      },
    };

    const normalized = normalizeCartResponse(response);

    expect(normalized.items).toHaveLength(1);
    expect(normalized.subtotal).toBe(200);
    expect(normalized.total).toBe(0);
  });
});
