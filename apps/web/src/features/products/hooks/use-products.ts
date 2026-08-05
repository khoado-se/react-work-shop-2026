import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCategories, getProducts, type CategoriesResponse, type ProductsResponse } from "../../../api";
import type {
  ProductFilters,
  ProductPagination,
  ProductSortOption,
  ShopCategory,
  ShopProduct,
} from "../types";

export function useProducts(filters: ProductFilters) {
  const productsQuery = useQuery({
    queryKey: ["products", "shop"],
    queryFn: () => getProducts({ limit: 100 }),
  });

  const categoriesQuery = useQuery({
    queryKey: ["products", "categories"],
    queryFn: getCategories,
  });

  const normalizedProducts = useMemo(
    () => normalizeProducts(productsQuery.data),
    [productsQuery.data],
  );

  const filteredProducts = useMemo(
    () => applyFiltersAndSort(normalizedProducts, filters),
    [normalizedProducts, filters],
  );

  const pagination = useMemo(
    () => paginateProducts(filteredProducts, filters.page, filters.pageSize),
    [filteredProducts, filters.page, filters.pageSize],
  );

  const categories = useMemo(
    () => normalizeCategories(categoriesQuery.data),
    [categoriesQuery.data],
  );

  return {
    products: filteredProducts.slice(
      (pagination.page - 1) * pagination.pageSize,
      pagination.page * pagination.pageSize,
    ),
    pagination,
    categories,
    isLoading: productsQuery.isLoading || categoriesQuery.isLoading,
    isError: productsQuery.isError || categoriesQuery.isError,
    error: productsQuery.error ?? categoriesQuery.error,
  };
}

function normalizeProducts(response?: ProductsResponse): ShopProduct[] {
  const products = response?.products ?? response?.items ?? [];

  return products.map((product) => {
    const normalizedBadge = deriveProductBadge(product.price, product.originalPrice, product.badge);

    return {
      id: product.id,
      slug: product.slug,
      title: product.title ?? product.name ?? `Product ${product.id}`,
      category: product.category ?? "uncategorized",
      price: product.price,
      originalPrice: product.originalPrice,
      badge: normalizedBadge?.label,
      badgeType: normalizedBadge?.type,
      rating: product.rating,
      description: product.description ?? product.shortDescription,
      thumbnail: product.thumbnail ?? product.images?.[0],
    };
  });
}

function deriveProductBadge(
  price: number,
  originalPrice?: number,
  fallbackBadge?: string,
): { label: string; type: "discount" | "new" } | undefined {
  if (typeof originalPrice === "number" && originalPrice > price && originalPrice > 0) {
    const percentage = Math.round(((originalPrice - price) / originalPrice) * 100);

    if (percentage > 0) {
      return {
        label: `-${percentage}%`,
        type: "discount",
      };
    }
  }

  if (typeof fallbackBadge === "string" && fallbackBadge.trim().toLowerCase() === "new") {
    return {
      label: "New",
      type: "new",
    };
  }

  return undefined;
}

function normalizeCategories(response?: CategoriesResponse): ShopCategory[] {
  const items = response?.items ?? [];

  return items.map((category) => ({
    value: category.slug ?? category.name.toLowerCase(),
    label: category.name,
    productCount: category.productCount,
  }));
}

function applyFiltersAndSort(products: ShopProduct[], filters: ProductFilters): ShopProduct[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      filters.category === "all" || product.category.toLowerCase() === filters.category;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      (product.description ?? "").toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return sortProducts(filteredProducts, filters.sort);
}

function sortProducts(products: ShopProduct[], sort: ProductSortOption): ShopProduct[] {
  const sortedProducts = [...products];

  switch (sort) {
    case "price-asc":
      sortedProducts.sort((a, b) => a.price - b.price);
      return sortedProducts;
    case "price-desc":
      sortedProducts.sort((a, b) => b.price - a.price);
      return sortedProducts;
    case "name-asc":
      sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
      return sortedProducts;
    case "name-desc":
      sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
      return sortedProducts;
    case "rating-desc":
      sortedProducts.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      return sortedProducts;
    default:
      return sortedProducts;
  }
}

function paginateProducts(
  products: ShopProduct[],
  requestedPage: number,
  pageSize: number,
): ProductPagination {
  const totalItems = products.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const page = Math.min(Math.max(requestedPage, 1), totalPages);
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return {
    page,
    pageSize,
    totalItems,
    totalPages,
    start,
    end,
  };
}
