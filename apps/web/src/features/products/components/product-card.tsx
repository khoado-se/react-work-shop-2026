import type { KeyboardEvent, MouseEvent } from "react";
import { Card } from "@react-workshop/ui/card";
import { Button } from "@react-workshop/ui/button";
import { useNavigate } from "react-router-dom";
import type { ShopProduct } from "../types";

type ProductCardProps = {
  product: ShopProduct;
  onAddToCart?: (product: ShopProduct) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const navigate = useNavigate();
  const hasDiscount =
    typeof product.originalPrice === "number" && product.originalPrice > product.price;
  const badgeClassName =
    product.badgeType === "new"
      ? "bg-[#2ec1ac]"
      : product.badgeType === "discount"
        ? "bg-[#e97171]"
        : undefined;

  const navigateToProductDetail = () => {
    navigate(`/products/${product.id}`);
  };

  const handleCardClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isInteractiveTarget(event.target, event.currentTarget)) {
      return;
    }

    navigateToProductDetail();
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (isInteractiveTarget(event.target, event.currentTarget)) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      navigateToProductDetail();
    }
  };

  const handleAddToCartClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (onAddToCart) {
      onAddToCart(product);
      return;
    }

    navigate("/cart");
  };

  return (
    <Card
      aria-label={`View ${product.title}`}
      className="group relative cursor-pointer overflow-hidden rounded-none border-0 bg-[#f4f5f7] p-0 shadow-none"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="link"
      tabIndex={0}
    >
      <img
        alt={product.title}
        className="h-[301px] w-full object-cover"
        src={product.thumbnail ?? "/images/product/product-01.png"}
      />

      {product.badge && badgeClassName ? (
        <span
          className={`absolute right-6 top-6 z-10 grid h-12 w-12 place-items-center rounded-full text-base font-medium leading-6 text-white ${badgeClassName}`}
        >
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

      <div className="absolute inset-0 hidden place-items-center bg-[#3a3a3a]/70 group-hover:grid">
        <div className="grid justify-items-center gap-6">
          <Button
            className="bg-white px-14 py-3 font-semibold text-[#b88e2f] hover:bg-[#f6f3ee]"
            onClick={handleAddToCartClick}
            type="button"
            variant="ghost"
          >
            Add to cart
          </Button>
          <div className="flex gap-5 text-white">
            <button className="font-medium" type="button">
              Share
            </button>
            <button className="font-medium" type="button">
              Compare
            </button>
            <button className="font-medium" type="button">
              Like
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function isInteractiveTarget(target: EventTarget | null, currentTarget: HTMLElement): boolean {
  if (!(target instanceof Element)) {
    return false;
  }

  const closestInteractive = target.closest(
    'button, a, input, select, textarea, [role="button"], [role="link"]',
  );

  return Boolean(closestInteractive && closestInteractive !== currentTarget);
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
