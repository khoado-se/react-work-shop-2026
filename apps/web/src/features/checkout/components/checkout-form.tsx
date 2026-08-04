import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@react-workshop/ui/button";
import { Field, FieldError, Input, Label } from "@react-workshop/ui/input";
import { useCart } from "../../cart/hooks/use-cart";
import { submitCheckoutOrder } from "../api/submit-checkout";
import { checkoutFormSchema } from "../schemas/checkout-form.schema";
import type { CheckoutFormValues } from "../types";
import { OrderSummary } from "./order-summary";

export function CheckoutForm() {
  const { cart, clearCart, isSyncing } = useCart();
  const form = useForm<CheckoutFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "Sri Lanka",
      address: "",
      city: "",
      province: "Western Province",
      zipCode: "",
      additionalInformation: "",
      paymentMethod: "bank-transfer",
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: submitCheckoutOrder,
    onSuccess: () => {
      clearCart();
      form.reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        country: "Sri Lanka",
        address: "",
        city: "",
        province: "Western Province",
        zipCode: "",
        additionalInformation: "",
        paymentMethod: "bank-transfer",
      });
    },
  });

  const handleSubmit = (values: CheckoutFormValues) => {
    const payload = {
      ...values,
      additionalInformation: values.additionalInformation?.trim() || undefined,
    };

    const parsedValues = checkoutFormSchema.safeParse(payload);

    if (!parsedValues.success) {
      parsedValues.error.issues.forEach((issue) => {
        const fieldName = issue.path[0];
        if (typeof fieldName === "string") {
          form.setError(fieldName as keyof CheckoutFormValues, {
            message: issue.message,
          });
        }
      });
      return;
    }

    checkoutMutation.mutate(parsedValues.data);
  };

  return (
    <form className="grid gap-20 lg:grid-cols-[1fr_0.86fr]" onSubmit={form.handleSubmit(handleSubmit)}>
      <div className="grid gap-9">
        <h2 className="mb-1 text-4xl font-semibold">Billing details</h2>

        <div className="grid gap-8 sm:grid-cols-2">
          <Field className="gap-5">
            <Label className="text-base" htmlFor="first-name">First Name</Label>
            <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="first-name" isInvalid={Boolean(form.formState.errors.firstName)} {...form.register("firstName")} />
            <FieldError>{form.formState.errors.firstName?.message}</FieldError>
          </Field>

          <Field className="gap-5">
            <Label className="text-base" htmlFor="last-name">Last Name</Label>
            <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="last-name" isInvalid={Boolean(form.formState.errors.lastName)} {...form.register("lastName")} />
            <FieldError>{form.formState.errors.lastName?.message}</FieldError>
          </Field>
        </div>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="country">Country / Region</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="country" isInvalid={Boolean(form.formState.errors.country)} {...form.register("country")} />
          <FieldError>{form.formState.errors.country?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="address">Street address</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="address" isInvalid={Boolean(form.formState.errors.address)} {...form.register("address")} />
          <FieldError>{form.formState.errors.address?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="city">Town / City</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="city" isInvalid={Boolean(form.formState.errors.city)} {...form.register("city")} />
          <FieldError>{form.formState.errors.city?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="province">Province</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="province" isInvalid={Boolean(form.formState.errors.province)} {...form.register("province")} />
          <FieldError>{form.formState.errors.province?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="zip-code">ZIP code</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="zip-code" isInvalid={Boolean(form.formState.errors.zipCode)} {...form.register("zipCode")} />
          <FieldError>{form.formState.errors.zipCode?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="phone">Phone</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="phone" isInvalid={Boolean(form.formState.errors.phone)} {...form.register("phone")} />
          <FieldError>{form.formState.errors.phone?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="email">Email address</Label>
          <Input className="h-[75px] rounded-[10px] border-[#9f9f9f] px-6" id="email" isInvalid={Boolean(form.formState.errors.email)} type="email" {...form.register("email")} />
          <FieldError>{form.formState.errors.email?.message}</FieldError>
        </Field>

        <Field className="gap-5">
          <Label className="text-base" htmlFor="additional-information">Additional information</Label>
          <textarea
            className="min-h-[75px] rounded-[10px] border border-[#9f9f9f] px-6 py-6 text-sm outline-none"
            id="additional-information"
            placeholder="Additional information"
            {...form.register("additionalInformation")}
          />
        </Field>
      </div>

      <div>
        <OrderSummary
          cart={cart}
          onPaymentMethodChange={(value) => {
            form.setValue("paymentMethod", value, { shouldValidate: true });
          }}
          paymentMethod={form.watch("paymentMethod")}
        />

        <Button
          className="mx-auto mt-4 inline-flex h-auto rounded-[15px] px-[102px] py-4 text-xl"
          disabled={cart.items.length === 0 || isSyncing}
          isLoading={checkoutMutation.isPending}
          type="submit"
          variant="outline"
        >
          Place order
        </Button>

        {checkoutMutation.isSuccess ? (
          <p className="mt-4 rounded bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Order placed successfully.
          </p>
        ) : null}

        {checkoutMutation.isError ? (
          <p className="mt-4 rounded bg-red-50 px-4 py-3 text-sm text-red-700">
            Unable to place order right now.
          </p>
        ) : null}

        {cart.items.length === 0 ? (
          <p className="mt-4 text-sm text-[#898989]">Add products to your cart before checkout.</p>
        ) : null}
      </div>
    </form>
  );
}
