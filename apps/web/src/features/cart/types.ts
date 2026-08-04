import type { Cart, CartItem, CartResponse, Product } from "../../api";

export type CartStoreItem = {
  productId: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail?: string;
  subtotal: number;
};

export type CartStoreData = {
  items: CartStoreItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
};

export function createEmptyCart(): CartStoreData {
  return {
    items: [],
    subtotal: 0,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: 0,
  };
}

export function createCartItemFromProduct(product: Product, quantity = 1): CartStoreItem {
  const title = product.title ?? product.name ?? `Product ${product.id}`;
  const thumbnail = product.thumbnail ?? product.images?.[0];
  const subtotal = product.price * quantity;

  return {
    productId: product.id,
    title,
    price: product.price,
    quantity,
    thumbnail,
    subtotal,
  };
}

export function normalizeCartResponse(response: CartResponse): CartStoreData {
  const cart = "cart" in response ? response.cart : response;
  return normalizeCart(cart);
}

function normalizeCart(cart: Cart): CartStoreData {
  const items = (cart.items ?? cart.products ?? []).map(normalizeCartItem);
  const subtotal = cart.subtotal ?? items.reduce((total, item) => total + item.subtotal, 0);
  const shipping = cart.shipping ?? 0;
  const tax = cart.tax ?? 0;
  const discount = cart.discount ?? 0;
  const total = cart.total ?? subtotal + shipping + tax - discount;

  return {
    items,
    subtotal,
    shipping,
    tax,
    discount,
    total,
  };
}

function normalizeCartItem(item: CartItem): CartStoreItem {
  const subtotal = item.subtotal ?? item.total ?? item.price * item.quantity;
  const title = item.title ?? item.name ?? `Product ${item.productId}`;
  const thumbnail = item.thumbnail ?? item.image;

  return {
    productId: item.productId,
    title,
    price: item.price,
    quantity: item.quantity,
    thumbnail,
    subtotal,
  };
}
