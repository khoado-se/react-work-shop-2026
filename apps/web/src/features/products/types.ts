export type ProductSortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc"
  | "rating-desc";

export type ProductFilters = {
  page: number;
  pageSize: number;
  query: string;
  category: string;
  sort: ProductSortOption;
};

export type ShopProduct = {
  id: number;
  slug?: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeType?: "discount" | "new";
  rating?: number;
  description?: string;
  thumbnail?: string;
};

export type ShopCategory = {
  value: string;
  label: string;
  productCount?: number;
};

export type ProductPagination = {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  start: number;
  end: number;
};
