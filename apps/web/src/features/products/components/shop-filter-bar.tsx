import type { ProductFilters, ProductSortOption, ShopCategory } from "../types";

type ShopFilterBarProps = {
  filters: ProductFilters;
  categories: ShopCategory[];
  summaryText: string;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSortOption) => void;
  onPageSizeChange: (value: number) => void;
  onQueryChange: (value: string) => void;
};

export function ShopFilterBar({
  filters,
  categories,
  summaryText,
  onCategoryChange,
  onSortChange,
  onPageSizeChange,
  onQueryChange,
}: ShopFilterBarProps) {
  return (
    <section className="bg-[#f9f1e7]">
      <div className="mx-auto flex min-h-[100px] w-[min(1242px,calc(100%-32px))] flex-wrap items-center justify-between gap-y-3 py-4 lg:flex-nowrap lg:py-0">
        <div className="flex items-center">
          <div className="flex items-center gap-3 text-[20px] font-normal leading-normal text-black">
            <img
              alt="Filter"
              className="h-[25px] w-[25px]"
              src="/images/shop/filtering.svg"
            />
            <span>Filter</span>
          </div>

          <button
            aria-label="Grid view"
            className="ml-[23px] grid h-7 w-7 place-items-center"
            type="button"
          >
            <img alt="" aria-hidden="true" className="h-7 w-7" src="/images/shop/grid-big-round.svg" />
          </button>

          <button
            aria-label="List view"
            className="ml-6 grid h-6 w-6 place-items-center"
            type="button"
          >
            <img alt="" aria-hidden="true" className="h-6 w-6" src="/images/shop/view-list.svg" />
          </button>

          <div className="ml-[30px] flex h-[37px] w-px items-center justify-center">
            <img
              alt=""
              aria-hidden="true"
              className="h-[2px] w-[37px] rotate-90"
              src="/images/shop/line-5.svg"
            />
          </div>

          <span className="ml-[34px] text-base font-normal leading-normal text-black">
            {summaryText}
          </span>

          <div className="sr-only">
            <label>
              Category
              <select
                onChange={(event) => onCategoryChange(event.target.value)}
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

            <input
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search products"
              value={filters.query}
            />
          </div>
        </div>

        <div className="flex items-center gap-[29px]">
          <label className="flex items-center text-[20px] font-normal leading-normal text-black">
            Show
            <select
              className="ml-[17px] h-[55px] w-[55px] border-none bg-white px-0 text-center text-[20px] font-normal leading-normal text-[#9f9f9f] outline-none"
              onChange={(event) => onPageSizeChange(Number.parseInt(event.target.value, 10) || 8)}
              value={String(filters.pageSize)}
            >
              <option value="4">4</option>
              <option value="8">8</option>
              <option value="12">12</option>
              <option value="16">16</option>
            </select>
          </label>

          <label className="flex items-center text-[20px] font-normal leading-normal text-black">
            Short by
            <select
              className="ml-[17px] h-[55px] w-[188px] border-none bg-white px-[30px] text-[20px] font-normal leading-normal text-[#9f9f9f] outline-none"
              onChange={(event) => onSortChange(event.target.value as ProductSortOption)}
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
        </div>
      </div>
    </section>
  );
}
