import { z } from "zod";

export const ContactFormSchema = z.object({
  email: z
    .string()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  message: z.string().min(1, "Enter a message."),
});
