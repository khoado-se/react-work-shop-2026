import { renderHook, waitFor } from "@testing-library/react";
import { delay, http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "../../../test/msw-server";
import { createWrapper } from "../../../test/test-providers";
import { useProducts } from "./use-products";

const productsUrl = "https://dummyjson.com/c/abbb-80dc-4582-8e14";
const categoriesUrl = "https://dummyjson.com/c/796e-8dd2-4c34-8a9c";

describe("useProducts with MSW", () => {
  it("starts in loading state and resolves with data", async () => {
    server.use(
      http.get(productsUrl, async () => {
        await delay(100);
        return HttpResponse.json({
          total: 1,
          products: [{ id: 11, name: "Maya", category: "chairs", price: 300 }],
        });
      }),
      http.get(categoriesUrl, () => HttpResponse.json({ items: [{ name: "Chairs" }] })),
    );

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

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products[0]?.title).toBe("Maya");
  });

  it("reports error state when products request fails", async () => {
    server.use(
      http.get(productsUrl, () => HttpResponse.json({ message: "failed" }, { status: 500 })),
      http.get(categoriesUrl, () => HttpResponse.json({ items: [] })),
    );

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
  });

  it("handles empty response", async () => {
    server.use(
      http.get(productsUrl, () => HttpResponse.json({ total: 0, products: [] })),
      http.get(categoriesUrl, () => HttpResponse.json({ items: [] })),
    );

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
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products).toEqual([]);
    expect(result.current.pagination.totalItems).toBe(0);
  });
});
