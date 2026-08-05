import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { createShopProduct } from "../../../test/fixtures/products";
import { createWrapper } from "../../../test/test-providers";
import { ProductGrid } from "./product-grid";

const navigateMock = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();

  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

describe("ProductGrid", () => {
  it("renders fallback message when no products are provided", () => {
    render(<ProductGrid products={[]} />, { wrapper: createWrapper() });

    expect(screen.getByText("No products matched the current filter.")).toBeInTheDocument();
  });

  it("renders a card for each product", () => {
    const products = [
      createShopProduct({ id: 1, title: "Product A" }),
      createShopProduct({ id: 2, title: "Product B" }),
    ];

    render(<ProductGrid products={products} />, { wrapper: createWrapper() });

    expect(screen.getByRole("link", { name: "View Product A" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Product B" })).toBeInTheDocument();
  });
});
