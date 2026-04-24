"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { makeContactSchema } from "@/lib/validations/contact";
import type { Dictionary } from "@/app/[locale]/dictionaries";

type ContactFormProps = {
  dict: Dictionary;
};

export function ContactForm({ dict }: ContactFormProps) {
  const { form, validation } = dict.contact;
  const schema = makeContactSchema(validation);
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const [lastError, setLastError] = useState<string | null>(null);

  const onSubmit = async (values: FormValues) => {
    setLastError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.status === 429) {
        toast.error(form.errorRateLimit);
        setLastError(form.errorRateLimit);
        return;
      }

      if (!response.ok) {
        toast.error(form.error);
        setLastError(form.error);
        return;
      }

      toast.success(form.success);
      reset();
    } catch {
      toast.error(form.error);
      setLastError(form.error);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4"
      aria-describedby={lastError ? "contact-error" : undefined}
    >
      <div className="grid gap-2">
        <Label htmlFor="contact-name">{form.name}</Label>
        <Input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder={form.namePlaceholder}
          aria-invalid={errors.name ? true : undefined}
          {...register("name")}
        />
        {errors.name ? (
          <p className="text-xs text-destructive" role="alert">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="contact-email">{form.email}</Label>
        <Input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder={form.emailPlaceholder}
          aria-invalid={errors.email ? true : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p className="text-xs text-destructive" role="alert">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="contact-message">{form.message}</Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder={form.messagePlaceholder}
          aria-invalid={errors.message ? true : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs text-destructive" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="mt-2 h-11 gap-2 px-5"
      >
        <Send aria-hidden />
        {isSubmitting ? form.submitting : form.submit}
      </Button>

      {lastError ? (
        <p
          id="contact-error"
          role="status"
          aria-live="polite"
          className="text-xs text-muted-foreground"
        >
          {dict.contact.fallback}
        </p>
      ) : null}
    </form>
  );
}
