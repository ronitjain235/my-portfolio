import { Resend } from "resend";
import { z } from "zod";
import { contactSchema } from "@/lib/validation";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Please check the highlighted fields.", fields: z.flattenError(parsed.error).fieldErrors },
      { status: 422 },
    );
  }

  const { name, email, subject, message, website } = parsed.data;
  // Bots fill the hidden field. Return a generic success without sending anything.
  if (website) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return Response.json(
      { ok: false, error: "The contact form isn't configured yet. Please reach out via email or LinkedIn instead." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html: `<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p><p><strong>Subject:</strong> ${escape(subject)}</p><hr/><p style="white-space:pre-wrap">${escape(message)}</p>`,
  });

  if (error) {
    console.error("Contact email failed:", error.name);
    return Response.json(
      { ok: false, error: "Your message couldn't be sent. Please try again, or email me directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
