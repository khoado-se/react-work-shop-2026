import type { CartStoreData } from "../../cart/types";
import type { PaymentMethodOption } from "../types";

type OrderSummaryProps = {
  cart: CartStoreData;
  paymentMethod: "bank-transfer" | "cash-on-delivery";
  onPaymentMethodChange: (value: "bank-transfer" | "cash-on-delivery") => void;
};

const paymentOptions: PaymentMethodOption[] = [
  {
    value: "bank-transfer",
    label: "Direct Bank Transfer",
    description:
      "Make your payment directly into our bank account. Please use your Order ID as the payment reference.",
  },
  {
    value: "cash-on-delivery",
    label: "Cash On Delivery",
    description: "Pay with cash when your order is delivered to your address.",
  },
];

export function OrderSummary({ cart, onPaymentMethodChange, paymentMethod }: OrderSummaryProps) {
  return (
    <aside className="self-start">
      <div className="border-b border-[#d9d9d9] pb-8">
        <div className="mb-4 flex justify-between text-2xl font-medium">
          <span>Product</span>
          <span>Subtotal</span>
        </div>

        {cart.items.map((item) => (
          <div className="mb-4 flex justify-between" key={item.productId}>
            <span className="text-[#898989]">
              {item.title} <span className="font-medium text-black">x {item.quantity}</span>
            </span>
            <span>{formatRupiah(item.subtotal)}</span>
          </div>
        ))}

        <div className="mb-4 flex justify-between">
          <span>Subtotal</span>
          <span>{formatRupiah(cart.subtotal)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span>Total</span>
          <span className="text-2xl font-bold text-[#b88e2f]">{formatRupiah(cart.total)}</span>
        </div>
      </div>

      <div className="grid gap-4 py-8">
        {paymentOptions.map((option) => (
          <label className="flex items-start gap-3" key={option.value}>
            <input
              checked={paymentMethod === option.value}
              name="payment-method"
              onChange={() => onPaymentMethodChange(option.value)}
              type="radio"
            />
            <span>
              <span className="block font-medium">{option.label}</span>
              {option.description ? (
                <span className="mt-1 block text-sm leading-relaxed text-[#898989]">
                  {option.description}
                </span>
              ) : null}
            </span>
          </label>
        ))}

        <p className="leading-relaxed">
          Your personal data will be used to support your experience throughout this
          website and for other purposes described in our <strong>privacy policy</strong>.
        </p>
      </div>
    </aside>
  );
}

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
