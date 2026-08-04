import { z } from "zod";

export const checkoutFormSchema = z.object({
  firstName: z.string().trim().min(2, "First name must be at least 2 characters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 characters"),
  email: z.email("Enter a valid email address"),
  phone: z.string().trim().min(8, "Phone number must be at least 8 characters"),
  country: z.string().trim().min(2, "Country is required"),
  address: z.string().trim().min(5, "Street address is required"),
  city: z.string().trim().min(2, "Town / city is required"),
  province: z.string().trim().min(2, "Province is required"),
  zipCode: z.string().trim().min(3, "ZIP code is required"),
  additionalInformation: z.string().optional(),
  paymentMethod: z.enum(["bank-transfer", "cash-on-delivery"]),
  cartId: z.number().optional(),
});

export type CheckoutFormSchema = z.infer<typeof checkoutFormSchema>;
