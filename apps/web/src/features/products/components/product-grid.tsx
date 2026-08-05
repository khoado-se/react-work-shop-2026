import type { ShopProduct } from "../types";
import { ProductCard } from "./product-card";

type ProductGridProps = {
  products: ShopProduct[];
  onAddToCart?: (product: ShopProduct) => void;
};

export function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded bg-[#f9f1e7] px-6 py-8 text-center text-[#3a3a3a]">
        No products matched the current filter.
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} onAddToCart={onAddToCart} product={product} />
      ))}
    </div>
  );
}
