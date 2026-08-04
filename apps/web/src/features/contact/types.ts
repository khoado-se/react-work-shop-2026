import type { ContactRequest } from "../../api";

export type ContactFormValues = ContactRequest;

export type ContactInfoBlock = {
  title: string;
  content: string[];
};
