import { act, renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { useProductFilter } from "./use-product-filter";

function createRouterWrapper(initialPath = "/shop") {
  return function Wrapper({ children }: PropsWithChildren) {
    return (
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route element={<>{children}</>} path="*" />
        </Routes>
      </MemoryRouter>
    );
  };
}

describe("useProductFilter", () => {
  it("parses filter values from search params", () => {
    const { result } = renderHook(() => useProductFilter(), {
      wrapper: createRouterWrapper(
        "/shop?page=2&pageSize=12&q=desk&category=chairs&sort=price-desc",
      ),
    });

    expect(result.current.filters).toEqual({
      page: 2,
      pageSize: 12,
      query: "desk",
      category: "chairs",
      sort: "price-desc",
    });
  });

  it("falls back to defaults for invalid values", () => {
    const { result } = renderHook(() => useProductFilter(), {
      wrapper: createRouterWrapper("/shop?page=-2&pageSize=0&sort=unknown"),
    });

    expect(result.current.filters.page).toBe(1);
    expect(result.current.filters.pageSize).toBe(8);
    expect(result.current.filters.sort).toBe("default");
  });

  it("resets page when category or query changes", async () => {
    const { result } = renderHook(() => useProductFilter(), {
      wrapper: createRouterWrapper("/shop?page=3&category=tables&q=lamp"),
    });

    act(() => {
      result.current.setCategory("all");
    });

    await waitFor(() => {
      expect(result.current.filters.category).toBe("all");
      expect(result.current.filters.page).toBe(1);
    });

    act(() => {
      result.current.setQuery("chair");
    });

    await waitFor(() => {
      expect(result.current.filters.page).toBe(1);
      expect(result.current.filters.query).toBe("chair");
    });
  });
});
