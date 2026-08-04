import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "@react-workshop/ui/button";
import { Field, FieldError, Input, Label } from "@react-workshop/ui/input";
import { submitContactForm } from "../api/submit-contact";
import type { ContactFormValues } from "../types";

export function ContactForm() {
  const form = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: submitContactForm,
  });

  return (
    <form
      className="grid gap-9"
      onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
    >
      <Field className="gap-5">
        <Label className="text-base font-medium" htmlFor="contact-name">
          Your name
        </Label>
        <Input
          className="h-[75px] rounded-[10px] border-[#9f9f9f] px-8 font-normal"
          id="contact-name"
          isInvalid={Boolean(form.formState.errors.name)}
          placeholder="Abc"
          {...form.register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
          })}
        />
        <FieldError>{form.formState.errors.name?.message}</FieldError>
      </Field>

      <Field className="gap-5">
        <Label className="text-base font-medium" htmlFor="contact-email">
          Email address
        </Label>
        <Input
          className="h-[75px] rounded-[10px] border-[#9f9f9f] px-8 font-normal"
          id="contact-email"
          isInvalid={Boolean(form.formState.errors.email)}
          placeholder="abc@def.com"
          type="email"
          {...form.register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email address",
            },
          })}
        />
        <FieldError>{form.formState.errors.email?.message}</FieldError>
      </Field>

      <Field className="gap-5">
        <Label className="text-base font-medium" htmlFor="contact-subject">
          Subject
        </Label>
        <Input
          className="h-[75px] rounded-[10px] border-[#9f9f9f] px-8 font-normal"
          id="contact-subject"
          placeholder="This is optional"
          {...form.register("subject")}
        />
      </Field>

      <Field className="gap-5">
        <Label className="text-base font-medium" htmlFor="contact-message">
          Message
        </Label>
        <textarea
          className="min-h-[120px] rounded-[10px] border border-[#9f9f9f] px-8 py-6 text-sm outline-none"
          id="contact-message"
          placeholder="Hi, I would like to ask about"
          {...form.register("message", {
            required: "Message is required",
            minLength: {
              value: 10,
              message: "Message must be at least 10 characters",
            },
          })}
        />
        <FieldError>{form.formState.errors.message?.message}</FieldError>
      </Field>

      <Button className="h-[55px] w-[237px] rounded" isLoading={mutation.isPending} type="submit">
        Submit
      </Button>

      {mutation.isSuccess ? (
        <p className="rounded bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Your message has been sent successfully.
        </p>
      ) : null}

      {mutation.isError ? (
        <p className="rounded bg-red-50 px-4 py-3 text-sm text-red-700">
          Unable to send your message right now.
        </p>
      ) : null}
    </form>
  );
}
