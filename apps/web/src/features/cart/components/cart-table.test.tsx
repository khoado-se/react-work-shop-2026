import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { CartStoreItem } from "../types";
import { CartTable } from "./cart-table";

const sampleItem: CartStoreItem = {
  productId: 9,
  title: "Asgaard Sofa",
  price: 25_000_000,
  quantity: 2,
  subtotal: 50_000_000,
  thumbnail: "/images/product/product-01.png",
};

describe("CartTable", () => {
  it("renders empty-state view when cart has no items", () => {
    render(
      <MemoryRouter>
        <CartTable
          items={[]}
          onDecreaseQuantity={vi.fn()}
          onIncreaseQuantity={vi.fn()}
          onRemoveItem={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Your cart is currently empty.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Continue shopping" })).toHaveAttribute(
      "href",
      "/shop",
    );
  });

  it("triggers quantity and remove callbacks", async () => {
    const user = userEvent.setup();
    const onDecreaseQuantity = vi.fn();
    const onIncreaseQuantity = vi.fn();
    const onRemoveItem = vi.fn();

    render(
      <MemoryRouter>
        <CartTable
          items={[sampleItem]}
          onDecreaseQuantity={onDecreaseQuantity}
          onIncreaseQuantity={onIncreaseQuantity}
          onRemoveItem={onRemoveItem}
        />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "-" }));
    await user.click(screen.getByRole("button", { name: "+" }));
    await user.click(screen.getByRole("button", { name: "Remove" }));

    expect(onDecreaseQuantity).toHaveBeenCalledWith(9, 2);
    expect(onIncreaseQuantity).toHaveBeenCalledWith(9, 2);
    expect(onRemoveItem).toHaveBeenCalledWith(9);
  });
});
