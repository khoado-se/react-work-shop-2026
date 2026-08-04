import { Link } from "react-router-dom";
import { ProductGrid } from "../features/products/components/product-grid";
import { useProducts } from "../features/products/hooks/use-products";

export function HomePage() {
  const featuredProducts = useProducts({
    page: 1,
    pageSize: 8,
    query: "",
    category: "all",
    sort: "default",
  });

  return (
    <>
      <section className="relative min-h-[716px] overflow-hidden bg-[#f9f1e7]">
        <img
          alt="Interior room"
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/home/home-22.jpg"
        />
        <div className="relative mx-auto grid min-h-[716px] w-[min(1240px,calc(100%-32px))] items-center justify-items-end py-12">
          <div className="w-full max-w-[643px] rounded-[10px] bg-[#fff3e3] px-8 py-12 md:px-14 md:py-16">
            <p className="mb-1 font-semibold tracking-[3px]">New Arrival</p>
            <h1 className="mb-4 text-[40px] font-bold leading-[1.25] text-[#b88e2f] md:text-[52px]">
              Discover Our New Collection
            </h1>
            <p className="mb-11 text-lg font-medium leading-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis.
            </p>
            <Link
              className="inline-flex bg-[#b88e2f] px-[72px] py-6 font-bold uppercase text-white hover:bg-[#9d7626]"
              to="/shop"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto w-[min(1183px,calc(100%-32px))]">
          <div className="mb-12 text-center">
            <h2 className="text-[32px] font-bold text-[#333]">Browse The Range</h2>
            <p className="text-xl text-[#666]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {rangeItems.map((item) => (
              <Link className="text-center" key={item.title} to="/shop">
                <img
                  alt={item.title}
                  className="h-[480px] w-full rounded-[10px] object-cover"
                  src={item.imageSrc}
                />
                <h3 className="mt-7 text-2xl font-semibold text-[#333]">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto w-[min(1236px,calc(100%-32px))]">
          <h2 className="mb-8 text-center text-[40px] font-bold text-[#3a3a3a]">
            Our Products
          </h2>

          {featuredProducts.isLoading ? (
            <p className="text-center text-[#898989]">Loading featured products...</p>
          ) : null}

          {featuredProducts.isError ? (
            <p className="mb-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">
              {featuredProducts.error instanceof Error
                ? featuredProducts.error.message
                : "Unable to load featured products."}
            </p>
          ) : null}

          {!featuredProducts.isLoading && !featuredProducts.isError ? (
            <ProductGrid products={featuredProducts.products} />
          ) : null}

          <div className="mt-8 text-center">
            <Link
              className="inline-flex border border-[#b88e2f] px-[78px] py-3 font-semibold text-[#b88e2f] hover:bg-[#b88e2f] hover:text-white"
              to="/shop"
            >
              Show More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const rangeItems = [
  {
    title: "Dining",
    imageSrc: "/images/home/home-04.png",
  },
  {
    title: "Living",
    imageSrc: "/images/home/home-08.png",
  },
  {
    title: "Bedroom",
    imageSrc: "/images/home/home-12.png",
  },
];
