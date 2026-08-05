import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { CartStoreData } from "../types";
import { CartTotalsCard } from "./cart-totals-card";

const cart: CartStoreData = {
  items: [
    {
      productId: 1,
      title: "Sofa",
      price: 1_000,
      quantity: 2,
      subtotal: 2_000,
    },
  ],
  subtotal: 2_000,
  shipping: 0,
  tax: 0,
  discount: 0,
  total: 2_000,
};

describe("CartTotalsCard", () => {
  it("renders totals and checkout link", () => {
    render(
      <MemoryRouter>
        <CartTotalsCard cart={cart} isSyncing={false} onClearCart={vi.fn()} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Cart Totals")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Check Out" })).toHaveAttribute(
      "href",
      "/checkout",
    );
  });

  it("calls clear cart and disables clear button while syncing", async () => {
    const user = userEvent.setup();
    const onClearCart = vi.fn();

    const { rerender } = render(
      <MemoryRouter>
        <CartTotalsCard cart={cart} isSyncing={false} onClearCart={onClearCart} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Clear Cart" }));
    expect(onClearCart).toHaveBeenCalledTimes(1);

    rerender(
      <MemoryRouter>
        <CartTotalsCard cart={cart} isSyncing onClearCart={onClearCart} />
      </MemoryRouter>,
    );

    expect(screen.getByRole("button", { name: "Clear Cart" })).toBeDisabled();
  });
});
