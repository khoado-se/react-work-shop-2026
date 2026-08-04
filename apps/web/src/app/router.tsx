import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AboutPage } from "../pages/about";
import { CartPage } from "../pages/cart";
import { CheckoutPage } from "../pages/checkout";
import { ContactPage } from "../pages/contact";
import { HomePage } from "../pages/home";
import { ProductDetailPage } from "../pages/product-detail";
import { ShopPage } from "../pages/shop";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/shop",
    element: <ShopPage />,
  },
  {
    path: "/products/:productId",
    element: <ProductDetailPage />,
  },
  {
    path: "/cart",
    element: <CartPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/checkout",
    element: <CheckoutPage />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}