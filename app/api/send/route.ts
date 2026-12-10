import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { ContactFormSchema } from "@/app/utilities/validationSchema";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendFailure = () =>
  NextResponse.json({ message: "Unable to send message." }, { status: 502 });

export const POST = async (request: NextRequest) => {
  const body: unknown = await request.json().catch(() => null);

  const validation = ContactFormSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(validation.error.format(), { status: 400 });
  }
  const { email, message } = validation.data;

  try {
    const { data, error } = await resend.emails.send({
      from: "accounts@bokaiwang.com",
      to: "bk.wang1989@gmail.com",
      reply_to: email,
      subject: `Mail from ${email}`,
      html: `<p>${message}!</p>`,
    });

    if (error || !data?.id) return sendFailure();

    return NextResponse.json({ ok: true });
  } catch {
    return sendFailure();
  }
};
