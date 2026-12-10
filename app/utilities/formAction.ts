import axios from "axios";
import { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { ContactFormSchema } from "./validationSchema";

type FormData = z.infer<typeof ContactFormSchema>;

export const sendEmail: SubmitHandler<FormData> = async (data) => {
  const response = await axios.post<{ ok: boolean }>("/api/send", data);
  if (response.data?.ok !== true) {
    throw new Error("The email request was not accepted.");
  }
};
