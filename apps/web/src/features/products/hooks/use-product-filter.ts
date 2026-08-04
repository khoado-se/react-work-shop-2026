import { useSearchParams } from "react-router-dom";
import type { ProductFilters, ProductSortOption } from "../types";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 8;
const DEFAULT_SORT: ProductSortOption = "default";

export function useProductFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: ProductFilters = {
    page: parsePositiveNumber(searchParams.get("page"), DEFAULT_PAGE),
    pageSize: parsePositiveNumber(searchParams.get("pageSize"), DEFAULT_PAGE_SIZE),
    query: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "all",
    sort: parseSort(searchParams.get("sort")),
  };

  const setPage = (page: number) => {
    updateSearchParams({ page: String(Math.max(page, 1)) }, false);
  };

  const setPageSize = (pageSize: number) => {
    updateSearchParams({ pageSize: String(pageSize), page: "1" }, true);
  };

  const setCategory = (category: string) => {
    updateSearchParams({ category, page: "1" }, true);
  };

  const setSort = (sort: ProductSortOption) => {
    updateSearchParams({ sort, page: "1" }, true);
  };

  const setQuery = (query: string) => {
    updateSearchParams({ q: query, page: "1" }, true);
  };

  function updateSearchParams(
    nextValues: Record<string, string>,
    shouldResetPage: boolean,
  ) {
    const next = new URLSearchParams(searchParams);

    Object.entries(nextValues).forEach(([key, value]) => {
      if (!value || value === "all") {
        next.delete(key);
        return;
      }

      if (key === "page" && value === "1") {
        next.delete(key);
        return;
      }

      if (key === "pageSize" && value === String(DEFAULT_PAGE_SIZE)) {
        next.delete(key);
        return;
      }

      if (key === "sort" && value === DEFAULT_SORT) {
        next.delete(key);
        return;
      }

      next.set(key, value);
    });

    if (shouldResetPage) {
      next.delete("page");
    }

    setSearchParams(next);
  }

  return {
    filters,
    setPage,
    setPageSize,
    setCategory,
    setSort,
    setQuery,
  };
}

function parsePositiveNumber(value: string | null, fallback: number): number {
  const parsedValue = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}

function parseSort(value: string | null): ProductSortOption {
  const validSortValues: ProductSortOption[] = [
    "default",
    "price-asc",
    "price-desc",
    "name-asc",
    "name-desc",
    "rating-desc",
  ];

  return validSortValues.includes(value as ProductSortOption)
    ? (value as ProductSortOption)
    : DEFAULT_SORT;
}
