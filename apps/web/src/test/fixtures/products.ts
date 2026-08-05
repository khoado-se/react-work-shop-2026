import type { ShopProduct } from "../../features/products/types";

export function createShopProduct(overrides: Partial<ShopProduct> = {}): ShopProduct {
  return {
    id: 1,
    title: "Syltherine",
    category: "chairs",
    price: 2_500_000,
    description: "Stylish cafe chair",
    thumbnail: "/images/product/product-01.png",
    ...overrides,
  };
}
