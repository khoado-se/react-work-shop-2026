import { FeatureStrip } from "../components/feature-strip";
import { PageHero } from "../components/page-hero";
import { CartTable } from "../features/cart/components/cart-table";
import { CartTotalsCard } from "../features/cart/components/cart-totals-card";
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

            {!isLoadingCart ? (
              <CartTable
                items={cart.items}
                onDecreaseQuantity={(productId, currentQuantity) => {
                  updateQuantity({
                    productId,
                    quantity: Math.max(1, currentQuantity - 1),
                  });
                }}
                onIncreaseQuantity={(productId, currentQuantity) => {
                  updateQuantity({
                    productId,
                    quantity: currentQuantity + 1,
                  });
                }}
                onRemoveItem={removeItem}
              />
            ) : null}

            {error ? (
              <p className="mt-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
            ) : null}
          </div>

          <CartTotalsCard cart={cart} isSyncing={isSyncing} onClearCart={clearCart} />
        </div>
      </section>

      <FeatureStrip />
    </>
  );
}
