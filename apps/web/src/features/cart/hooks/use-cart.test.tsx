import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createWrapper } from "../../../test/test-providers";
import { useCartStore } from "../../../stores/cart-store";
import { useCart } from "./use-cart";

const getCartMock = vi.hoisted(() => vi.fn());
const addToCartMock = vi.hoisted(() => vi.fn());
const updateCartMock = vi.hoisted(() => vi.fn());
const removeFromCartMock = vi.hoisted(() => vi.fn());

vi.mock("../../../api", () => ({
  getCart: getCartMock,
  addToCart: addToCartMock,
  updateCart: updateCartMock,
  removeFromCart: removeFromCartMock,
}));

describe("useCart", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().setError(null);
    useCartStore.getState().setSyncing(false);

    getCartMock.mockReset();
    addToCartMock.mockReset();
    updateCartMock.mockReset();
    removeFromCartMock.mockReset();
  });

  it("loads cart data and normalizes it into store state", async () => {
    getCartMock.mockResolvedValue({
      total: 200,
      items: [{ productId: 1, quantity: 2, price: 100, title: "Lamp" }],
    });

    const { result } = renderHook(() => useCart(), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.isLoadingCart).toBe(false);
    });

    expect(result.current.cart.items).toHaveLength(1);
    expect(result.current.cart.subtotal).toBe(200);
  });

  it("adds and updates cart items through mutations", async () => {
    getCartMock.mockResolvedValue({ total: 0, items: [] });
    addToCartMock.mockResolvedValue({
      total: 300,
      items: [{ productId: 5, quantity: 3, price: 100, title: "Chair" }],
    });
    updateCartMock.mockResolvedValue({
      total: 500,
      items: [{ productId: 5, quantity: 5, price: 100, title: "Chair" }],
    });

    const { result } = renderHook(() => useCart(), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.isLoadingCart).toBe(false);
    });

    await result.current.addItemAsync({
      product: { id: 5, price: 100, title: "Chair" },
      quantity: 3,
    });

    expect(addToCartMock).toHaveBeenCalled();
    expect(result.current.cart.total).toBe(300);

    await result.current.updateQuantityAsync({ productId: 5, quantity: 5 });

    expect(updateCartMock).toHaveBeenCalled();
    expect(result.current.cart.total).toBe(500);
  });

  it("removes cart items and exposes mutation errors", async () => {
    getCartMock.mockResolvedValue({ total: 0, items: [] });
    removeFromCartMock.mockRejectedValue(new Error("remove failed"));

    const { result } = renderHook(() => useCart(), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.isLoadingCart).toBe(false);
    });

    await expect(result.current.removeItemAsync(10)).rejects.toThrow("remove failed");

    expect(result.current.error).toBe("Unable to remove item from cart.");
  });
});
