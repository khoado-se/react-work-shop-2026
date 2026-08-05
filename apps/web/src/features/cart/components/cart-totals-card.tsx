import { Button } from "@react-workshop/ui/button";
import { Link } from "react-router-dom";
import type { CartStoreData } from "../types";

type CartTotalsCardProps = {
  cart: CartStoreData;
  isSyncing: boolean;
  onClearCart: () => void;
};

export function CartTotalsCard({ cart, isSyncing, onClearCart }: CartTotalsCardProps) {
  return (
    <aside className="h-fit bg-[#f9f1e7] px-12 py-8">
      <h2 className="mb-10 text-center text-[32px] font-semibold">Cart Totals</h2>
      <div className="grid gap-6">
        <div className="flex justify-between">
          <span className="font-medium">Subtotal</span>
          <span className="text-[#898989]">{formatRupiah(cart.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Total</span>
          <span className="text-xl font-medium text-[#b88e2f]">{formatRupiah(cart.total)}</span>
        </div>
        <Link
          className="mx-auto mt-2 inline-flex rounded-[15px] border border-black px-14 py-3 text-xl hover:bg-black hover:text-white"
          to="/checkout"
        >
          Check Out
        </Link>
        <Button
          className="mt-2 w-full rounded-[10px]"
          disabled={cart.items.length === 0 || isSyncing}
          onClick={onClearCart}
          variant="secondary"
        >
          Clear Cart
        </Button>
      </div>
    </aside>
  );
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
