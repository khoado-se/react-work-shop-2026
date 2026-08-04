import { useEffect } from "react";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateCart,
  type Product,
} from "../../../api";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCartStore } from "../../../stores/cart-store";
import { normalizeCartResponse } from "../types";

type AddItemPayload = {
  product: Product;
  quantity?: number;
};

type UpdateQuantityPayload = {
  productId: number;
  quantity: number;
};

export function useCart() {
  const queryClient = useQueryClient();
  const cart = useCartStore((state) => state.cart);
  const isSyncing = useCartStore((state) => state.isSyncing);
  const error = useCartStore((state) => state.error);
  const setCart = useCartStore((state) => state.setCart);
  const setSyncing = useCartStore((state) => state.setSyncing);
  const setError = useCartStore((state) => state.setError);
  const addLocalItem = useCartStore((state) => state.addLocalItem);
  const updateLocalQuantity = useCartStore((state) => state.updateLocalQuantity);
  const removeLocalItem = useCartStore((state) => state.removeLocalItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  useEffect(() => {
    if (cartQuery.data) {
      setCart(normalizeCartResponse(cartQuery.data));
    }
  }, [cartQuery.data, setCart]);

  const addItemMutation = useMutation({
    mutationFn: async ({ product, quantity = 1 }: AddItemPayload) => {
      return addToCart({
        userId: 1,
        products: [{ id: product.id, quantity }],
      });
    },
    onMutate: ({ product, quantity = 1 }) => {
      setSyncing(true);
      setError(null);
      addLocalItem(product, quantity);
    },
    onSuccess: (response) => {
      setCart(normalizeCartResponse(response));
      void queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      setError("Unable to add the selected item to cart.");
    },
    onSettled: () => {
      setSyncing(false);
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ productId, quantity }: UpdateQuantityPayload) => {
      return updateCart({
        merge: true,
        products: [{ id: productId, quantity }],
      });
    },
    onMutate: ({ productId, quantity }) => {
      setSyncing(true);
      setError(null);
      updateLocalQuantity(productId, quantity);
    },
    onSuccess: (response) => {
      setCart(normalizeCartResponse(response));
      void queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      setError("Unable to update item quantity.");
    },
    onSettled: () => {
      setSyncing(false);
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (productId: number) => {
      return removeFromCart({ productId });
    },
    onMutate: (productId) => {
      setSyncing(true);
      setError(null);
      removeLocalItem(productId);
    },
    onSuccess: (response) => {
      setCart(normalizeCartResponse(response));
      void queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      setError("Unable to remove item from cart.");
    },
    onSettled: () => {
      setSyncing(false);
    },
  });

  return {
    cart,
    isSyncing,
    error,
    isLoadingCart: cartQuery.isLoading,
    isErrorCart: cartQuery.isError,
    loadCartError: cartQuery.error,
    addItem: addItemMutation.mutate,
    addItemAsync: addItemMutation.mutateAsync,
    updateQuantity: updateQuantityMutation.mutate,
    updateQuantityAsync: updateQuantityMutation.mutateAsync,
    removeItem: removeItemMutation.mutate,
    removeItemAsync: removeItemMutation.mutateAsync,
    clearCart,
    refetchCart: cartQuery.refetch,
  };
}
