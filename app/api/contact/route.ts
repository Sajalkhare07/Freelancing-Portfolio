import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { resend } from "@/lib/resend";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact payload" }, { status: 400 });
  }

  if (!resend || !process.env.CONTACT_TO_EMAIL || !process.env.RESEND_FROM_EMAIL) {
    return NextResponse.json({ error: "Email service is not configured" }, { status: 503 });
  }

  const { name, email, projectType, budget, message } = parsed.data;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `New portfolio inquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      `Budget: ${budget || "Flexible"}`,
      "",
      message
    ].join("\n")
  });

  return NextResponse.json({ ok: true });
}
