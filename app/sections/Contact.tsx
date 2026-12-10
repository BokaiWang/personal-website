"use client";
import React, { useEffect } from "react";
import SectionHeader from "../_components/SectionHeader";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ContactFormSchema } from "../utilities/validationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendEmail } from "../utilities/formAction";

type FormData = z.infer<typeof ContactFormSchema>;

const fieldClassName =
  "w-full rounded-lg border border-brand-700 bg-brand-300 px-3 py-2 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-darkMode-100 dark:bg-darkMode-700";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: { email: "", message: "" },
  });

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-xl scroll-m-20 px-4 sm:px-6"
    >
      <SectionHeader>Contact Me</SectionHeader>
      <p className="mb-6 break-words text-base leading-relaxed sm:text-lg">
        Feel free to contact me directly at{" "}
        <a
          className="underline hover:text-brand-700"
          href="mailto:bk.wang1989@gmail.com"
        >
          bk.wang1989@gmail.com
        </a>{" "}
        or through this form.
      </p>
      <form
        onSubmit={handleSubmit(sendEmail)}
        noValidate
        className="flex flex-col gap-5 rounded-lg bg-brand-200 p-4 dark:bg-darkMode-600 sm:p-8"
      >
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block font-medium">
            Email address
          </label>
          <input
            {...register("email")}
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${fieldClassName} min-h-[44px]`}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-2 text-sm text-rose-800 dark:text-rose-300"
            >
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block font-medium">
            Message
          </label>
          <textarea
            {...register("message")}
            id="contact-message"
            rows={6}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`${fieldClassName} block resize-y`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-2 text-sm text-rose-800 dark:text-rose-300"
            >
              {errors.message.message}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-[44px] rounded-full bg-brand-500 px-4 transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 dark:bg-brand-800 dark:hover:bg-brand-700"
          >
            {isSubmitting ? "Sending…" : "Send message"}
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            className="min-h-[44px] rounded-full border-2 border-brand-500 bg-brand-100 px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 dark:border-brand-800 dark:bg-darkMode-600 dark:hover:bg-darkMode-400"
            onClick={() => reset()}
          >
            Clear
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
