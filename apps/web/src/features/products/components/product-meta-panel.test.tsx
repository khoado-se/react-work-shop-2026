import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { ProductMetaPanel } from "./product-meta-panel";

function renderPanel() {
  const onDecrease = vi.fn();
  const onIncrease = vi.fn();
  const onAddToCart = vi.fn();

  render(
    <MemoryRouter>
      <ProductMetaPanel
        category="chairs"
        description="Comfortable chair"
        isAdding={false}
        onAddToCart={onAddToCart}
        onDecrease={onDecrease}
        onIncrease={onIncrease}
        originalPrice={300}
        price={200}
        quantity={2}
        title="Syltherine"
      />
    </MemoryRouter>,
  );

  return { onDecrease, onIncrease, onAddToCart };
}

describe("ProductMetaPanel", () => {
  it("renders title, pricing, and compare link", () => {
    renderPanel();

    expect(screen.getByRole("heading", { name: "Syltherine" })).toBeInTheDocument();
    expect(screen.getAllByText(/Rp/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole("link", { name: "+ Compare" })).toHaveAttribute("href", "/shop");
  });

  it("triggers quantity and add-to-cart actions", async () => {
    const user = userEvent.setup();
    const { onDecrease, onIncrease, onAddToCart } = renderPanel();

    await user.click(screen.getByRole("button", { name: "-" }));
    await user.click(screen.getByRole("button", { name: "+" }));
    await user.click(screen.getByRole("button", { name: "Add To Cart" }));

    expect(onDecrease).toHaveBeenCalledTimes(1);
    expect(onIncrease).toHaveBeenCalledTimes(1);
    expect(onAddToCart).toHaveBeenCalledTimes(1);
  });
});
