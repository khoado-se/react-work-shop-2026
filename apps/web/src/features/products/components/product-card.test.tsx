import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createShopProduct } from "../../../test/fixtures/products";
import { createWrapper } from "../../../test/test-providers";
import { ProductCard } from "./product-card";

const navigateMock = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();

  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

describe("ProductCard", () => {
  beforeEach(() => {
    navigateMock.mockReset();
  });

  it("navigates to product detail when card area is clicked", async () => {
    const user = userEvent.setup();
    const product = createShopProduct({ id: 42 });

    render(<ProductCard product={product} />, { wrapper: createWrapper() });

    await user.click(screen.getByRole("link", { name: "View Syltherine" }));

    expect(navigateMock).toHaveBeenCalledWith("/products/42");
  });

  it("does not navigate when Add to cart is clicked and executes callback", async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    const product = createShopProduct({ id: 7 });

    render(<ProductCard onAddToCart={onAddToCart} product={product} />, {
      wrapper: createWrapper(),
    });

    await user.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(onAddToCart).toHaveBeenCalledWith(product);
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it("supports keyboard navigation on the card", async () => {
    const user = userEvent.setup();
    const product = createShopProduct({ id: 13 });

    render(<ProductCard product={product} />, { wrapper: createWrapper() });

    const card = screen.getByRole("link", { name: "View Syltherine" });
    card.focus();

    await user.keyboard("{Enter}");

    expect(navigateMock).toHaveBeenCalledWith("/products/13");
  });

  it("renders overlay actions and discount badge details", () => {
    const product = createShopProduct({
      badge: "-30%",
      badgeType: "discount",
      originalPrice: 3_500_000,
    });

    render(<ProductCard product={product} />, { wrapper: createWrapper() });

    expect(screen.getByRole("button", { name: "Add to cart" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Share" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Compare" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Like" })).toBeInTheDocument();
    expect(screen.getByText("-30%")).toBeInTheDocument();
    expect(screen.getByText(/Rp.*3.500.000/i)).toBeInTheDocument();
  });

  it("hides badge and original price when product has no discount", () => {
    const product = createShopProduct({
      badge: undefined,
      badgeType: undefined,
      originalPrice: undefined,
    });

    render(<ProductCard product={product} />, { wrapper: createWrapper() });

    expect(screen.queryByText("New")).not.toBeInTheDocument();
    expect(screen.getAllByText(/Rp/i)).toHaveLength(1);
  });
});
