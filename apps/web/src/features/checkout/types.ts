import type { CheckoutRequest } from "../../api";

export type CheckoutFormValues = CheckoutRequest;

export type PaymentMethodOption = {
  value: CheckoutFormValues["paymentMethod"];
  label: string;
  description?: string;
};
