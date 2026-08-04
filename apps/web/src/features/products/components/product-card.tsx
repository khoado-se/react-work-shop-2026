import { Card } from "@react-workshop/ui/card";
import { Link } from "react-router-dom";
import type { ShopProduct } from "../types";

type ProductCardProps = {
  product: ShopProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    typeof product.originalPrice === "number" && product.originalPrice > product.price;

  return (
    <Card className="group relative overflow-hidden rounded-none border-0 bg-[#f4f5f7] p-0 shadow-none">
      <Link to={`/products/${product.id}`}>
        <img
          alt={product.title}
          className="h-[301px] w-full object-cover"
          src={product.thumbnail ?? "/images/product/product-01.png"}
        />
      </Link>

      {product.badge ? (
        <span className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-[#2ec1ac] text-sm font-medium text-white">
          {product.badge}
        </span>
      ) : null}

      <div className="p-4">
        <h3 className="text-2xl font-semibold text-[#3a3a3a]">{product.title}</h3>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm font-medium text-[#898989]">
          {product.description ?? "Crafted for modern interiors."}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <strong className="text-xl font-semibold text-[#3a3a3a]">
            {formatRupiah(product.price)}
          </strong>
          {hasDiscount ? (
            <span className="text-sm text-[#b0b0b0] line-through">
              {formatRupiah(product.originalPrice ?? product.price)}
            </span>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
