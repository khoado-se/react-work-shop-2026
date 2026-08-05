import { Link } from "react-router-dom";
import { useCart } from "../features/cart/hooks/use-cart";
import { ProductGrid } from "../features/products/components/product-grid";
import { useProducts } from "../features/products/hooks/use-products";

export function HomePage() {
  const { addItem } = useCart();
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
            <ProductGrid
              onAddToCart={(product) => {
                addItem({ product, quantity: 1 });
              }}
              products={featuredProducts.products}
            />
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

      <section className="bg-[#fcf8f3] py-11">
        <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] items-center gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h2 className="text-[40px] font-bold leading-tight text-[#3a3a3a]">
              50+ Beautiful rooms inspiration
            </h2>
            <p className="mt-2 max-w-[370px] font-medium leading-6 text-[#616161]">
              Our designer already made a lot of beautiful prototype of rooms that
              inspire you.
            </p>
            <Link className="mt-6 inline-flex bg-[#b88e2f] px-9 py-3 font-semibold text-white" to="/shop">
              Explore More
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-[404px_1fr]">
            <div className="relative">
              <img
                alt="Room inspiration"
                className="h-[582px] w-full object-cover"
                src="/images/home/home-10.png"
              />
              <div className="absolute bottom-6 left-6 flex">
                <div className="bg-white/80 px-8 py-8">
                  <p className="text-[#616161]">01 - Bed Room</p>
                  <h3 className="mt-2 text-[28px] font-semibold text-[#3a3a3a]">
                    Inner Peace
                  </h3>
                </div>
                <div className="grid w-12 place-items-center self-end bg-[#b88e2f] py-4 text-white">
                  -&gt;
                </div>
              </div>
            </div>

            <img
              alt="Room"
              className="hidden h-[486px] w-full object-cover md:block"
              src="/images/home/home-11.png"
            />
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 pt-14">
        <div className="mx-auto w-[min(1440px,100%)]">
          <div className="mb-10 text-center">
            <p className="text-xl font-semibold text-[#616161]">Share your setup with</p>
            <h2 className="text-[40px] font-bold leading-tight text-[#3a3a3a]">
              #FuniroFurniture
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4 lg:px-0">
            {galleryImages.map((image) => (
              <div className={image.className} key={image.src}>
                <img
                  alt={image.alt}
                  className="h-full w-full object-cover"
                  src={image.src}
                />
              </div>
            ))}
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

const galleryImages = [
  {
    src: "/images/home/home-14.png",
    alt: "Decorative setup 1",
    className: "row-span-2 aspect-[0.88]",
  },
  {
    src: "/images/home/home-15.png",
    alt: "Decorative setup 2",
    className: "aspect-[1.15]",
  },
  {
    src: "/images/home/home-16.png",
    alt: "Decorative setup 3",
    className: "row-span-2 aspect-[0.95]",
  },
  {
    src: "/images/home/home-17.png",
    alt: "Decorative setup 4",
    className: "aspect-[1.1]",
  },
  {
    src: "/images/home/home-18.png",
    alt: "Decorative setup 5",
    className: "row-span-2 aspect-[0.8]",
  },
  {
    src: "/images/home/home-19.png",
    alt: "Decorative setup 6",
    className: "aspect-[1.2]",
  },
  {
    src: "/images/home/home-20.png",
    alt: "Decorative setup 7",
    className: "aspect-[1.15]",
  },
  {
    src: "/images/home/home-21.png",
    alt: "Decorative setup 8",
    className: "aspect-[1.2]",
  },
  {
    src: "/images/home/home-23.png",
    alt: "Decorative setup 9",
    className: "aspect-[1.1]",
  },
  {
    src: "/images/home/home-24.png",
    alt: "Decorative setup 10",
    className: "aspect-[1.1]",
  },
];
