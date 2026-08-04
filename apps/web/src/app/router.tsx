import { Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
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
    element: <SiteLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "shop",
        element: <ShopPage />,
      },
      {
        path: "products/:productId",
        element: <ProductDetailPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "checkout",
        element: <CheckoutPage />,
      },
    ],
  },
]);

function SiteLayout() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export function AppRouter() {
  return <RouterProvider router={router} />;
}