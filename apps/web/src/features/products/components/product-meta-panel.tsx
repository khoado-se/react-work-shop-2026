import { Button } from "@react-workshop/ui/button";
import { Link } from "react-router-dom";

type ProductMetaPanelProps = {
  title: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  quantity: number;
  isAdding: boolean;
  error?: string | null;
  onDecrease: () => void;
  onIncrease: () => void;
  onAddToCart: () => void;
};

const sizeOptions = ["L", "XL", "XS"] as const;
const colorOptions = ["#816dfa", "#000000", "#b88e2f"] as const;

export function ProductMetaPanel({
  title,
  price,
  originalPrice,
  description,
  category,
  quantity,
  isAdding,
  error,
  onDecrease,
  onIncrease,
  onAddToCart,
}: ProductMetaPanelProps) {
  const hasDiscount = typeof originalPrice === "number" && originalPrice > price;

  return (
    <div>
      <h1 className="text-[42px] font-normal">{title}</h1>
      <p className="mt-2 text-2xl font-medium text-[#898989]">{formatRupiah(price)}</p>
      {hasDiscount ? (
        <p className="mt-1 text-sm text-[#b0b0b0] line-through">{formatRupiah(originalPrice)}</p>
      ) : null}

      <div className="mt-4 flex items-center gap-5">
        <span className="text-xl text-[#ffc700]">5.0 / 5</span>
        <span className="h-8 w-px bg-[#9f9f9f]" />
        <span className="text-sm text-[#9f9f9f]">5 Customer Review</span>
      </div>

      <p className="mt-5 max-w-[424px] text-sm leading-6">{description}</p>

      <div className="mt-6">
        <p className="mb-3 text-sm text-[#9f9f9f]">Size</p>
        <div className="flex gap-4">
          {sizeOptions.map((size, index) => (
            <button
              className={
                index === 0
                  ? "h-[30px] w-[30px] rounded bg-[#b88e2f] text-white"
                  : "h-[30px] w-[30px] rounded bg-[#f9f1e7]"
              }
              key={size}
              type="button"
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-3 text-sm text-[#9f9f9f]">Color</p>
        <div className="flex gap-4">
          {colorOptions.map((color) => (
            <span className="h-[30px] w-[30px] rounded-full" key={color} style={{ backgroundColor: color }} />
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-5 border-b border-[#d9d9d9] pb-14">
        <div className="flex h-16 items-center rounded-[10px] border border-[#9f9f9f]">
          <button className="px-4" onClick={onDecrease} type="button">
            -
          </button>
          <span className="px-5">{quantity}</span>
          <button className="px-4" onClick={onIncrease} type="button">
            +
          </button>
        </div>

        <Button
          className="h-16 rounded-[15px] px-12 text-xl"
          isLoading={isAdding}
          onClick={onAddToCart}
          variant="outline"
        >
          Add To Cart
        </Button>

        <Link
          className="inline-flex h-16 items-center rounded-[15px] border border-black px-12 text-xl hover:bg-black hover:text-white"
          to="/shop"
        >
          + Compare
        </Link>
      </div>

      {error ? (
        <p className="mt-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      <div className="mt-10 grid gap-3 text-[#9f9f9f]">
        <p>SKU : SS001</p>
        <p>Category : {category}</p>
        <p>Tags : Sofa, Chair, Home, Shop</p>
        <p>Share : FB IN TW</p>
      </div>
    </div>
  );
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
