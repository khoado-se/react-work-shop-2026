import { Link } from "react-router-dom";
import type { CartStoreItem } from "../types";

type CartTableProps = {
  items: CartStoreItem[];
  onDecreaseQuantity: (productId: number, currentQuantity: number) => void;
  onIncreaseQuantity: (productId: number, currentQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
};

export function CartTable({
  items,
  onDecreaseQuantity,
  onIncreaseQuantity,
  onRemoveItem,
}: CartTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded bg-[#f9f1e7] px-6 py-10 text-center">
        <p className="text-[#3a3a3a]">Your cart is currently empty.</p>
        <Link className="mt-5 inline-flex text-[#b88e2f] underline" to="/shop">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <table className="w-full min-w-[760px]">
      <thead className="bg-[#f9f1e7]">
        <tr>
          <th className="px-6 py-4 text-left">Product</th>
          <th className="px-6 py-4 text-left">Price</th>
          <th className="px-6 py-4 text-left">Quantity</th>
          <th className="px-6 py-4 text-left">Subtotal</th>
          <th className="px-6 py-4 text-left">Action</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.productId}>
            <td className="px-6 py-10">
              <div className="flex items-center gap-6">
                <img
                  alt={item.title}
                  className="h-[105px] w-[105px] rounded-[10px] bg-[#f9f1e7] object-cover"
                  src={item.thumbnail ?? "/images/product/product-01.png"}
                />
                <span className="text-[#898989]">{item.title}</span>
              </div>
            </td>
            <td className="px-6 py-10 text-[#898989]">{formatRupiah(item.price)}</td>
            <td className="px-6 py-10">
              <div className="flex h-10 w-[110px] items-center justify-between rounded border border-[#9f9f9f] px-2">
                <button
                  className="px-2"
                  onClick={() => onDecreaseQuantity(item.productId, item.quantity)}
                  type="button"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="px-2"
                  onClick={() => onIncreaseQuantity(item.productId, item.quantity)}
                  type="button"
                >
                  +
                </button>
              </div>
            </td>
            <td className="px-6 py-10">{formatRupiah(item.subtotal)}</td>
            <td className="px-6 py-10">
              <button
                className="text-[#b88e2f] hover:underline"
                onClick={() => onRemoveItem(item.productId)}
                type="button"
              >
                Remove
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
