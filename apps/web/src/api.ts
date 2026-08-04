import { createHttpClient } from "@react-workshop/http-client";

export type Product = {
  id: number;
  title?: string;
  name?: string;
  slug?: string;
  description?: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  brand?: string;
  category?: string;
  thumbnail?: string;
  images?: string[];
};

export type ProductsResponse = {
  products?: Product[];
  items?: Product[];
  total: number;
  skip?: number;
  limit?: number;
};

export type Category = {
  id?: number;
  name: string;
  slug?: string;
  url?: string;
  productCount?: number;
};

export type CategoriesResponse = {
  items?: Category[];
};

export type CompareResponse = {
  products: Product[];
};

export type Post = {
  id: number;
  title: string;
  body: string;
  tags?: string[];
  reactions?: number | { likes?: number; dislikes?: number };
  userId?: number;
};

export type PostsResponse = {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
};

export type CartItem = {
  id?: number | string;
  productId: number;
  title?: string;
  name?: string;
  price: number;
  quantity: number;
  subtotal?: number;
  total?: number;
  discountPercentage?: number;
  discountedTotal?: number;
  image?: string;
  thumbnail?: string;
};

export type Cart = {
  id?: number;
  userId?: number;
  items?: CartItem[];
  products?: CartItem[];
  subtotal?: number;
  shipping?: number;
  tax?: number;
  discount?: number;
  total: number;
  discountedTotal?: number;
  totalProducts?: number;
  totalQuantity?: number;
};

export type CartResponse = Cart | { cart: Cart };

export type AddCartRequest = {
  userId: number;
  products: Array<{
    id: number;
    quantity: number;
  }>;
};

export type UpdateCartRequest = {
  merge?: boolean;
  products: Array<{
    id: number;
    quantity: number;
  }>;
};

export type RemoveCartRequest = {
  productId: number;
};

export type CheckoutRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  address: string;
  city: string;
  province: string;
  zipCode: string;
  additionalInformation?: string;
  paymentMethod: "bank-transfer" | "cash-on-delivery";
  cartId?: number;
};

export type CheckoutResponse = {
  success: boolean;
  message: string;
  orderId?: string;
};

export type ContactRequest = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

export type ContactResponse = {
  success: boolean;
  message: string;
};

export type Todo = {
  id: number;
  title: string;
};

export const api = createHttpClient({
  baseURL: "https://dummyjson.com",
  timeout: 10_000,
});

const endpoint = {
  products: "https://dummyjson.com/c/abbb-80dc-4582-8e14",
  productDetail: "https://dummyjson.com/c/feb3-066a-4263-88a8",
  categories: "https://dummyjson.com/c/796e-8dd2-4c34-8a9c",
  compare: "https://dummyjson.com/c/ac50-924b-4fce-9002",
  posts: "https://dummyjson.com/c/5f3e-0afd-424a-a144",
  postDetail: "https://dummyjson.com/c/0641-2273-4e42-8738",
  cart: "https://dummyjson.com/c/4758-8939-498e-a12c",
  cartAdd: "https://dummyjson.com/c/0bd3-1de3-4e85-92fb",
  cartUpdate: "https://dummyjson.com/c/05e7-d03f-434a-960f",
  cartRemove: "https://dummyjson.com/c/dc1d-e752-4dc6-b4f7",
  checkout: "https://dummyjson.com/c/2bf1-c646-4b04-b713",
  contact: "https://dummyjson.com/c/d46d-a885-4d10-afc3",
} as const;

export function getProducts(params?: { limit?: number; skip?: number; q?: string }) {
  return api.get<ProductsResponse>(endpoint.products, { params });
}

export function getProductDetail(productId?: number | string) {
  if (productId) {
    return api.get<Product>(`/products/${productId}`);
  }

  return api.get<Product>(endpoint.productDetail);
}

export function getCategories() {
  return api.get<CategoriesResponse>(endpoint.categories);
}

export function getCompareProducts() {
  return api.get<CompareResponse>(endpoint.compare);
}

export function getPosts(params?: { limit?: number; skip?: number }) {
  return api.get<PostsResponse>(endpoint.posts, { params });
}

export function getPostDetail(postId?: number | string) {
  if (postId) {
    return api.get<Post>(`/posts/${postId}`);
  }

  return api.get<Post>(endpoint.postDetail);
}

export function getCart() {
  return api.get<CartResponse>(endpoint.cart);
}

export function addToCart(data: AddCartRequest) {
  return api.post<CartResponse, AddCartRequest>(endpoint.cartAdd, data);
}

export function updateCart(data: UpdateCartRequest) {
  return api.patch<CartResponse, UpdateCartRequest>(endpoint.cartUpdate, data);
}

export function removeFromCart(data: RemoveCartRequest) {
  return api.delete<CartResponse>(endpoint.cartRemove, {
    data,
  });
}

export function submitCheckout(data: CheckoutRequest) {
  return api.post<CheckoutResponse, CheckoutRequest>(endpoint.checkout, data);
}

export function submitContact(data: ContactRequest) {
  return api.post<ContactResponse, ContactRequest>(endpoint.contact, data);
}

export async function getTodos() {
  const response = await getProducts({ limit: 5 });

  const productItems = response.products ?? response.items ?? [];

  return productItems.map((product) => ({
    id: product.id,
    title: product.title ?? product.name ?? "Untitled product",
  }));
}
