import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/validation";
import { siteConfig } from "@/config/site";

// Lightweight in-memory rate limiter per IP (5 requests per 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);

  if (!entry || now > entry.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many enquiries submitted recently. Please try again later.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted form fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, company, enquiryType, challenge, message, website } =
      parsed.data;

    // Silent discard if honeypot field was filled by automated bots
    if (website && website.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Your enquiry has been received.",
      });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || toEmail;
    const subject = `[Vedyon Enquiry — ${enquiryType}] ${company} (${name})`;

    const plainText = [
      `New Business Enquiry — Vedyon Technologies`,
      `--------------------------------------------------`,
      `Name: ${name}`,
      `Business Email: ${email}`,
      `Company: ${company}`,
      `Nature of Enquiry: ${enquiryType}`,
      ``,
      `Project or Business Challenge:`,
      challenge,
      ``,
      message ? `Additional Message:\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const htmlBody = `
      <div style="font-family: Georgia, serif; color: #242116; background: #F3EEDF; padding: 32px;">
        <div style="max-width: 620px; margin: 0 auto; background: #FFFFFF; border: 1px solid #DCD5C3; padding: 32px;">
          <p style="font-family: monospace; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #9B7A3D; margin: 0 0 12px;">
            VEDYON TECHNOLOGIES // NEW ENQUIRY
          </p>
          <h2 style="font-weight: 400; font-size: 24px; margin: 0 0 24px; border-bottom: 1px solid #DCD5C3; padding-bottom: 16px;">
            ${escapeHtml(enquiryType)} — ${escapeHtml(company)}
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-family: sans-serif; font-size: 14px; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; color: #716B5D; width: 160px;">Name</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #716B5D;">Business Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #716B5D;">Company</td>
              <td style="padding: 8px 0;">${escapeHtml(company)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #716B5D;">Nature of Enquiry</td>
              <td style="padding: 8px 0;">${escapeHtml(enquiryType)}</td>
            </tr>
          </table>
          <div style="font-family: sans-serif; font-size: 14px; line-height: 1.6;">
            <p style="font-weight: 600; margin-bottom: 6px;">Project or Business Challenge:</p>
            <p style="white-space: pre-wrap; background: #F3EEDF; padding: 14px; border: 1px solid #DCD5C3;">${escapeHtml(challenge)}</p>
            ${
              message
                ? `<p style="font-weight: 600; margin: 18px 0 6px;">Additional Message:</p>
                   <p style="white-space: pre-wrap; background: #F3EEDF; padding: 14px; border: 1px solid #DCD5C3;">${escapeHtml(message)}</p>`
                : ""
            }
          </div>
        </div>
      </div>
    `;

    // Provider 1: Resend API if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: plainText,
          html: htmlBody,
        }),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        console.error("Resend delivery failed:", errorText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery service encountered an error. Please email technologiesvedyon@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message:
          "Your enquiry has been sent to Vedyon Technologies. We will follow up with you shortly.",
      });
    }

    // Provider 2: Standard SMTP (e.g., Gmail App Password via Nodemailer)
    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== "false",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Vedyon Website" <${fromEmail}>`,
        to: toEmail,
        replyTo: email,
        subject,
        text: plainText,
        html: htmlBody,
      });

      return NextResponse.json({
        ok: true,
        message:
          "Your enquiry has been sent to Vedyon Technologies. We will follow up with you shortly.",
      });
    }

    // Never simulate a false success when email credentials are not configured
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery is not configured on this environment yet. Please reach us directly at technologiesvedyon@gmail.com.",
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "An unexpected error occurred while processing your enquiry. Please email technologiesvedyon@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
