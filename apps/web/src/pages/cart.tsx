import { Link } from "react-router-dom";
import { Button } from "@react-workshop/ui/button";
import { PageHero } from "../components/page-hero";
import { useCart } from "../features/cart/hooks/use-cart";

export function CartPage() {
  const {
    cart,
    clearCart,
    error,
    isErrorCart,
    isLoadingCart,
    isSyncing,
    loadCartError,
    removeItem,
    updateQuantity,
  } = useCart();

  return (
    <>
      <PageHero backgroundImageSrc="/images/common/common-06.png" title="Cart" />

      <section className="py-16">
        <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-8 lg:grid-cols-[1fr_393px]">
          <div className="overflow-x-auto">
            {isLoadingCart ? <p className="text-[#898989]">Loading cart...</p> : null}
            {isErrorCart ? (
              <p className="mb-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">
                {loadCartError instanceof Error ? loadCartError.message : "Unable to load cart."}
              </p>
            ) : null}

            {!isLoadingCart && cart.items.length === 0 ? (
              <div className="rounded bg-[#f9f1e7] px-6 py-10 text-center">
                <p className="text-[#3a3a3a]">Your cart is currently empty.</p>
                <Link className="mt-5 inline-flex text-[#b88e2f] underline" to="/shop">
                  Continue shopping
                </Link>
              </div>
            ) : null}

            {cart.items.length > 0 ? (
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
                  {cart.items.map((item) => (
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
                            onClick={() => updateQuantity({ productId: item.productId, quantity: Math.max(1, item.quantity - 1) })}
                            type="button"
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="px-2"
                            onClick={() => updateQuantity({ productId: item.productId, quantity: item.quantity + 1 })}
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
                          onClick={() => removeItem(item.productId)}
                          type="button"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}

            {error ? (
              <p className="mt-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
            ) : null}
          </div>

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
                onClick={clearCart}
                variant="secondary"
              >
                Clear Cart
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}