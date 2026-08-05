import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CategoriesResponse, ProductsResponse } from "../../../api";
import { createWrapper } from "../../../test/test-providers";
import { useProducts } from "./use-products";

const getProductsMock = vi.hoisted(() => vi.fn());
const getCategoriesMock = vi.hoisted(() => vi.fn());

vi.mock("../../../api", () => ({
  getProducts: getProductsMock,
  getCategories: getCategoriesMock,
}));

describe("useProducts", () => {
  beforeEach(() => {
    getProductsMock.mockReset();
    getCategoriesMock.mockReset();
  });

  it("derives badge data and paginates filtered products", async () => {
    const productsResponse: ProductsResponse = {
      total: 2,
      products: [
        {
          id: 1,
          name: "Alpha Chair",
          category: "chairs",
          price: 200,
          originalPrice: 250,
          description: "Comfort",
        },
        {
          id: 2,
          name: "Beta Sofa",
          category: "sofas",
          price: 100,
          badge: "New",
          description: "Soft",
        },
      ],
    };

    const categoriesResponse: CategoriesResponse = {
      items: [{ name: "Chairs", slug: "chairs" }],
    };

    getProductsMock.mockResolvedValue(productsResponse);
    getCategoriesMock.mockResolvedValue(categoriesResponse);

    const { result } = renderHook(
      () =>
        useProducts({
          page: 1,
          pageSize: 1,
          query: "chair",
          category: "chairs",
          sort: "default",
        }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products).toHaveLength(1);
    expect(result.current.products[0]?.badge).toBe("-20%");
    expect(result.current.products[0]?.badgeType).toBe("discount");
    expect(result.current.pagination.totalItems).toBe(1);
    expect(result.current.categories[0]?.value).toBe("chairs");
  });

  it("returns loading state while product and category queries are pending", () => {
    getProductsMock.mockReturnValue(new Promise(() => undefined));
    getCategoriesMock.mockReturnValue(new Promise(() => undefined));

    const { result } = renderHook(
      () =>
        useProducts({
          page: 1,
          pageSize: 8,
          query: "",
          category: "all",
          sort: "default",
        }),
      { wrapper: createWrapper() },
    );

    expect(result.current.isLoading).toBe(true);
  });

  it("exposes query errors", async () => {
    getProductsMock.mockRejectedValue(new Error("boom"));
    getCategoriesMock.mockResolvedValue({ items: [] });

    const { result } = renderHook(
      () =>
        useProducts({
          page: 1,
          pageSize: 8,
          query: "",
          category: "all",
          sort: "default",
        }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBeInstanceOf(Error);
  });
});
