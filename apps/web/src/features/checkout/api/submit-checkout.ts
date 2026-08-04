import { submitCheckout } from "../../../api";
import type { CheckoutFormValues } from "../types";

export function submitCheckoutOrder(values: CheckoutFormValues) {
  return submitCheckout(values);
}
