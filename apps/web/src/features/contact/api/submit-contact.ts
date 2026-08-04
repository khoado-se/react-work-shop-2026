import { submitContact } from "../../../api";
import type { ContactFormValues } from "../types";

export function submitContactForm(values: ContactFormValues) {
  return submitContact(values);
}
