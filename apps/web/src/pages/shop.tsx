import { useEffect } from "react";
import { Button } from "@react-workshop/ui/button";
import { PageHero } from "../components/page-hero";
import { ProductGrid } from "../features/products/components/product-grid";
import { useProductFilter } from "../features/products/hooks/use-product-filter";
import { useProducts } from "../features/products/hooks/use-products";
import type { ProductSortOption } from "../features/products/types";

export function ShopPage() {
  const { filters, setCategory, setPage, setPageSize, setQuery, setSort } =
    useProductFilter();
  const { categories, error, isError, isLoading, pagination, products } =
    useProducts(filters);

  useEffect(() => {
    if (pagination.page !== filters.page) {
      setPage(pagination.page);
    }
  }, [filters.page, pagination.page, setPage]);

  const pageNumbers = Array.from(
    { length: pagination.totalPages },
    (_, index) => index + 1,
  );

  return (
    <>
      <PageHero backgroundImageSrc="/images/common/common-10.jpg" title="Shop" />

      <section className="bg-[#f9f1e7] py-8">
        <div className="mx-auto flex w-[min(1240px,calc(100%-32px))] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <label className="text-sm font-medium">
              Category
              <select
                className="ml-3 h-11 rounded-none border border-[#d9d9d9] bg-white px-4 text-sm"
                onChange={(event) => setCategory(event.target.value)}
                value={filters.category}
              >
                <option value="all">All</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                    {typeof category.productCount === "number"
                      ? ` (${category.productCount})`
                      : ""}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium">
              Sort
              <select
                className="ml-3 h-11 rounded-none border border-[#d9d9d9] bg-white px-4 text-sm"
                onChange={(event) => setSort(event.target.value as ProductSortOption)}
                value={filters.sort}
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A-Z</option>
                <option value="name-desc">Name: Z-A</option>
                <option value="rating-desc">Highest Rated</option>
              </select>
            </label>

            <label className="text-sm font-medium">
              Show
              <select
                className="ml-3 h-11 w-[90px] rounded-none border border-[#d9d9d9] bg-white px-4 text-sm"
                onChange={(event) =>
                  setPageSize(Number.parseInt(event.target.value, 10) || 8)
                }
                value={String(filters.pageSize)}
              >
                <option value="4">4</option>
                <option value="8">8</option>
                <option value="12">12</option>
                <option value="16">16</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <input
              className="h-11 min-w-[220px] border border-[#d9d9d9] bg-white px-4 text-sm outline-none"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              value={filters.query}
            />
            <span className="text-sm text-[#555]">
              Showing {pagination.start}-{pagination.end} of {pagination.totalItems} results
            </span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto w-[min(1236px,calc(100%-32px))]">
          {isLoading ? <p className="text-[#898989]">Loading products...</p> : null}
          {isError ? (
            <p className="rounded bg-red-50 px-4 py-3 text-sm text-red-700">
              {error instanceof Error
                ? error.message
                : "Unable to load product list."}
            </p>
          ) : null}

          {!isLoading && !isError ? <ProductGrid products={products} /> : null}

          {pagination.totalPages > 1 ? (
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {pageNumbers.map((pageNumber) => (
                <Button
                  className="h-12 min-w-12 rounded-[10px] px-4"
                  key={pageNumber}
                  onClick={() => setPage(pageNumber)}
                  size="sm"
                  variant={pageNumber === pagination.page ? "primary" : "secondary"}
                >
                  {pageNumber}
                </Button>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}