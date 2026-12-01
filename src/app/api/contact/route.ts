import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().default(""),
  projectType: z.string().trim().min(2).max(100),
  budget: z.string().trim().max(100).optional().default("Not specified"),
  message: z.string().trim().min(20).max(3000),
  turnstileToken: z.string().optional().default(""),
});

async function validateTurnstile(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    },
  );
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const parsed = contactSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json(
        { message: "Please check the form and try again." },
        { status: 400 },
      );
    }

    const isHuman = await validateTurnstile(parsed.data.turnstileToken);
    if (!isHuman) {
      return Response.json(
        { message: "Spam verification failed. Please try again." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !to || !from) {
      return Response.json(
        {
          message:
            "Email delivery is not configured yet. Add the Resend environment variables to enable it.",
        },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const data = parsed.data;
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Portfolio inquiry: ${data.projectType}`,
      html: `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(data.company || "Not provided")}</p>
        <p><strong>Project type:</strong> ${escapeHtml(data.projectType)}</p>
        <p><strong>Budget:</strong> ${escapeHtml(data.budget)}</p>
        <p><strong>Project details:</strong></p>
        <p>${escapeHtml(data.message).replaceAll("\n", "<br />")}</p>
      `,
    });

    if (error) {
      return Response.json(
        { message: "The inquiry could not be sent. Please try again." },
        { status: 502 },
      );
    }

    return Response.json({ message: "Thanks—your inquiry has been sent." });
  } catch {
    return Response.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
