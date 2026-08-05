import { useEffect } from "react";
import { FeatureStrip } from "../components/feature-strip";
import { PageHero } from "../components/page-hero";
import { useCart } from "../features/cart/hooks/use-cart";
import { ProductGrid } from "../features/products/components/product-grid";
import { useProductFilter } from "../features/products/hooks/use-product-filter";
import { useProducts } from "../features/products/hooks/use-products";
import { ShopFilterBar } from "../features/products/components/shop-filter-bar";
import { ShopPagination } from "../features/products/components/shop-pagination";

export function ShopPage() {
  const { addItem } = useCart();
  const { filters, setCategory, setPage, setPageSize, setQuery, setSort } =
    useProductFilter();
  const { categories, error, isError, isLoading, pagination, products } =
    useProducts(filters);

  useEffect(() => {
    if (pagination.page !== filters.page) {
      setPage(pagination.page);
    }
  }, [filters.page, pagination.page, setPage]);

  return (
    <>
      <PageHero backgroundImageSrc="/images/common/common-10.jpg" showLogo={false} title="Shop" />

      <ShopFilterBar
        categories={categories}
        filters={filters}
        onCategoryChange={setCategory}
        onPageSizeChange={setPageSize}
        onQueryChange={setQuery}
        onSortChange={setSort}
        summaryText={`Showing ${pagination.start}-${pagination.end} of ${pagination.totalItems} results`}
      />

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

          {!isLoading && !isError ? (
            <ProductGrid
              onAddToCart={(product) => {
                addItem({ product, quantity: 1 });
              }}
              products={products}
            />
          ) : null}

          <ShopPagination
            currentPage={pagination.page}
            onPageChange={setPage}
            totalPages={pagination.totalPages}
          />
        </div>
      </section>

      <FeatureStrip />
    </>
  );
}