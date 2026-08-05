import { FeatureStrip } from "../components/feature-strip";
import { PageHero } from "../components/page-hero";
import { CheckoutForm } from "../features/checkout/components/checkout-form";

export function CheckoutPage() {
  return (
    <>
      <PageHero backgroundImageSrc="/images/common/common-06.png" title="Checkout" />

      <section className="py-16">
        <div className="mx-auto w-[min(1240px,calc(100%-32px))]">
          <CheckoutForm />
        </div>
      </section>

      <FeatureStrip />
    </>
  );
}