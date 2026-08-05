import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "./cart-store";

describe("cart store", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().setError(null);
    useCartStore.getState().setSyncing(false);
  });

  it("adds, updates, and removes local items", () => {
    const store = useCartStore.getState();

    store.addLocalItem({ id: 1, price: 100, title: "Lamp" }, 2);
    expect(useCartStore.getState().cart.subtotal).toBe(200);

    store.updateLocalQuantity(1, 4);
    expect(useCartStore.getState().cart.subtotal).toBe(400);

    store.removeLocalItem(1);
    expect(useCartStore.getState().cart.items).toHaveLength(0);
  });

  it("resets cart and tracks syncing flags", () => {
    const store = useCartStore.getState();

    store.setSyncing(true);
    expect(useCartStore.getState().isSyncing).toBe(true);

    store.clearCart();
    expect(useCartStore.getState().cart.total).toBe(0);

    store.setError("network");
    expect(useCartStore.getState().error).toBe("network");
  });
});
