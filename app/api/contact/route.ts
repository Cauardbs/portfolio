import { NextResponse } from "next/server";
import { Resend } from "resend";

import { rateLimit } from "@/lib/rate-limit";
import { contactSchemaBase } from "@/lib/validations/contact";

export const runtime = "nodejs";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "cauardbs@gmail.com";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  const realIp = request.headers.get("x-real-ip");
  return realIp ?? "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const key = getClientKey(request);
  const limit = rateLimit(`contact:${key}`, 3, 60 * 60);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "rate_limited", retryAfter: limit.retryAfterSeconds },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchemaBase.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_payload", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "email_not_configured" },
      { status: 500 }
    );
  }

  const { name, email, message } = parsed.data;
  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: email,
      subject: `Contato via portfólio — ${name}`,
      text: `Nome: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
          <h2 style="margin:0 0 16px;font-size:18px;">Nova mensagem pelo portfólio</h2>
          <p style="margin:0 0 8px;color:#52525b;font-size:14px;"><strong>Nome:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 16px;color:#52525b;font-size:14px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <div style="border-top:1px solid #e4e4e7;padding-top:16px;font-size:15px;line-height:1.6;color:#18181b;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (result.error) {
      console.error("Resend error", result.error);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Resend unexpected error", error);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
