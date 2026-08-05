import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../features/cart/hooks/use-cart";
import { ProductGrid } from "../features/products/components/product-grid";
import { ProductMediaGallery } from "../features/products/components/product-media-gallery";
import { ProductMetaPanel } from "../features/products/components/product-meta-panel";
import { useProductDetail } from "../features/products/hooks/use-product-detail";
import { useProducts } from "../features/products/hooks/use-products";

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const parsedProductId = Number.parseInt(productId ?? "", 10);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string | null>(null);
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
  const relatedProductsQuery = useProducts({
    page: 1,
    pageSize: 4,
    query: "",
    category: product?.category ?? "all",
    sort: "default",
  });
  const relatedProducts = relatedProductsQuery.products.filter(
    (relatedProduct) => relatedProduct.id !== product?.id,
  );

  useEffect(() => {
    setActiveImage(productImage);
  }, [productImage]);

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
      <section className="bg-[#f9f1e7] py-8">
        <div className="mx-auto flex w-[min(1240px,calc(100%-32px))] flex-wrap items-center gap-6 text-[#9f9f9f]">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <Link to="/shop">Shop</Link>
          <span>&gt;</span>
          <span className="h-9 w-px bg-[#9f9f9f]" />
          <span className="text-black">{productTitle}</span>
        </div>
      </section>

      <section className="py-9">
        <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-20 lg:grid-cols-[553px_1fr]">
          <ProductMediaGallery
            activeImage={activeImage ?? productImage}
            images={productImages}
            onSelectImage={setActiveImage}
            title={productTitle}
          />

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
              <ProductMetaPanel
                category={productCategory}
                description={productDescription}
                error={error}
                isAdding={isSyncing}
                onAddToCart={handleAddToCart}
                onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
                onIncrease={() => setQuantity((value) => value + 1)}
                originalPrice={product.originalPrice}
                price={product.price}
                quantity={quantity}
                title={productTitle}
              />
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-y border-[#d9d9d9] py-12">
        <div className="mx-auto w-[min(1026px,calc(100%-32px))]">
          <div className="mb-9 flex flex-wrap justify-center gap-14 text-2xl">
            <span className="font-medium">Description</span>
            <span className="text-[#9f9f9f]">Additional Information</span>
            <span className="text-[#9f9f9f]">Reviews [5]</span>
          </div>
          <p className="mb-7 text-justify text-[#9f9f9f]">
            Embodying a clean interior spirit, this product balances practical comfort with
            a simple silhouette that works across modern living rooms.
          </p>
          <div className="grid gap-7 md:grid-cols-2">
            <img
              alt="Product detail visual"
              className="h-[348px] w-full rounded-[10px] bg-[#f9f1e7] object-cover"
              src="/images/home/home-01.png"
            />
            <img
              alt="Product detail visual"
              className="h-[348px] w-full rounded-[10px] bg-[#f9f1e7] object-cover"
              src="/images/home/home-03.png"
            />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto w-[min(1236px,calc(100%-32px))]">
          <h2 className="mb-7 text-center text-4xl font-medium">Related Products</h2>
          <ProductGrid products={relatedProducts.slice(0, 4)} />
        </div>
      </section>
    </>
  );
}
