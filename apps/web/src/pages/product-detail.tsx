import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@react-workshop/ui/button";
import { PageHero } from "../components/page-hero";
import { useCart } from "../features/cart/hooks/use-cart";
import { useProductDetail } from "../features/products/hooks/use-product-detail";

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const parsedProductId = Number.parseInt(productId ?? "", 10);
  const [quantity, setQuantity] = useState(1);
  const { addItem, error, isSyncing } = useCart();

  const productQuery = useProductDetail(
    Number.isFinite(parsedProductId) ? parsedProductId : null,
  );

  const product = productQuery.data;
  const productTitle = product?.title ?? product?.name ?? "Product";
  const productDescription =
    product?.description ??
    product?.shortDescription ??
    "This product detail will be expanded with full Furniro data in the next phase.";
  const productCategory = product?.category ?? "Furniture";
  const productImage = product?.thumbnail ?? product?.images?.[0] ?? "/images/product/product-01.png";
  const productImages = useMemo(() => {
    const gallery = [productImage, ...(product?.images ?? [])];
    return Array.from(new Set(gallery)).slice(0, 4);
  }, [product?.images, productImage]);

  const hasDiscount =
    typeof product?.originalPrice === "number" && product.originalPrice > product.price;

  const handleAddToCart = () => {
    if (!product) {
      return;
    }

    addItem({
      product,
      quantity,
    });
  };

  return (
    <>
      <PageHero backgroundImageSrc="/images/common/common-10.jpg" title="Product Detail" />

      <section className="py-9">
        <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-12 lg:grid-cols-[553px_1fr]">
          <div className="grid gap-8 sm:grid-cols-[76px_1fr]">
            <div className="grid grid-cols-4 gap-4 sm:grid-cols-1">
              {productImages.map((imageSrc) => (
                <img
                  alt=""
                  aria-hidden="true"
                  className="h-20 w-20 rounded-[10px] bg-[#f9f1e7] object-cover"
                  key={imageSrc}
                  src={imageSrc}
                />
              ))}
            </div>
            <div className="grid min-h-[500px] place-items-center rounded-[10px] bg-[#f9f1e7] p-8">
              <img alt={productTitle} className="max-h-[430px] w-full object-contain" src={productImage} />
            </div>
          </div>

          <div>
            {productQuery.isLoading ? <p className="text-[#898989]">Loading product...</p> : null}
            {productQuery.isError ? (
              <p className="rounded bg-red-50 px-4 py-3 text-sm text-red-700">
                Unable to load this product.
              </p>
            ) : null}

            {!productQuery.isLoading && !productQuery.isError && !product ? (
              <p className="rounded bg-[#f9f1e7] px-4 py-3 text-sm text-[#3a3a3a]">
                Product not found.
              </p>
            ) : null}

            {product ? (
              <>
                <h1 className="text-[42px] font-normal">{productTitle}</h1>
                <p className="mt-2 text-2xl font-medium text-[#898989]">
                  {formatRupiah(product.price)}
                </p>

                {hasDiscount ? (
                  <p className="mt-1 text-sm text-[#b0b0b0] line-through">
                    {formatRupiah(product.originalPrice ?? product.price)}
                  </p>
                ) : null}

                <p className="mt-5 max-w-[424px] text-sm leading-6">{productDescription}</p>

                <div className="mt-8 flex flex-wrap gap-5 border-b border-[#d9d9d9] pb-10">
                  <div className="flex h-16 items-center rounded-[10px] border border-[#9f9f9f]">
                    <button
                      className="px-4"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      type="button"
                    >
                      -
                    </button>
                    <span className="px-5">{quantity}</span>
                    <button
                      className="px-4"
                      onClick={() => setQuantity((value) => value + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>

                  <Button
                    className="h-16 rounded-[15px] px-12 text-xl"
                    isLoading={isSyncing}
                    onClick={handleAddToCart}
                    variant="outline"
                  >
                    Add To Cart
                  </Button>

                  <Link
                    className="inline-flex h-16 items-center rounded-[15px] border border-black px-12 text-xl hover:bg-black hover:text-white"
                    to="/cart"
                  >
                    Go To Cart
                  </Link>
                </div>

                {error ? (
                  <p className="mt-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
                ) : null}

                <div className="mt-8 grid gap-3 text-[#898989]">
                  <p>Category : {productCategory}</p>
                  <p>Product ID : {product.id}</p>
                </div>
              </>
            ) : null}
          </div>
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