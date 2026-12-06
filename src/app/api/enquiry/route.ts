import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  enquiryPayloadSchema,
  escapeHtml,
  sanitizeHeaderText,
} from "@/lib/enquiry-schema";
import { checkRateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 16384; // 16 KB

function extractClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Request must use application/json." },
      { status: 415 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload exceeds maximum allowed size." },
      { status: 413 }
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to read request payload." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload exceeds maximum allowed size." },
      { status: 413 }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed JSON payload." },
      { status: 400 }
    );
  }

  const parsed = enquiryPayloadSchema.safeParse(jsonBody);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "form";
      if (!errors[key]) {
        errors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the enquiry fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot rejection without invoking mail provider
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Unable to process submission." },
      { status: 400 }
    );
  }

  const clientIp = extractClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many enquiries were submitted from this connection. Please wait a few minutes or message us directly on WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Online email delivery is not configured on this server yet. Please contact KVN Interiors directly via WhatsApp (+91 76039 22493) or phone.",
      },
      { status: 503 }
    );
  }

  const serviceLabel =
    data.serviceType === "both"
      ? "Home Interiors & uPVC Windows/Doors"
      : data.serviceType === "interiors"
        ? "Home Interiors & Modular Kitchen"
        : "uPVC Windows & Doors";

  const subject = sanitizeHeaderText(
    `New KVN Enquiry (${serviceLabel}) — ${data.name}`
  );

  const htmlLines: string[] = [
    `<h2>New Website Enquiry — KVN Interiors</h2>`,
    `<p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>`,
    `<p><strong>Name:</strong> ${escapeHtml(data.name)}</p>`,
    `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(data.email || "Not provided")}</p>`,
    `<p><strong>Preferred Contact:</strong> ${escapeHtml(data.preferredContact)}</p>`,
    `<p><strong>Location:</strong> ${escapeHtml(data.location)}</p>`,
  ];

  if (data.interiorsDetails) {
    htmlLines.push(
      `<h3>Interiors Scope</h3>`,
      `<p><strong>Requirement:</strong> ${escapeHtml(data.interiorsDetails.requirementType)}</p>`,
      `<p><strong>Property Type:</strong> ${escapeHtml(data.interiorsDetails.propertyType)}</p>`
    );
  }

  if (data.upvcDetails) {
    htmlLines.push(
      `<h3>uPVC Scope</h3>`,
      `<p><strong>Products:</strong> ${escapeHtml(data.upvcDetails.scope)}</p>`,
      `<p><strong>Installation Nature:</strong> ${escapeHtml(data.upvcDetails.installationType)}</p>`,
      `<p><strong>Approx. Quantity / Dimensions:</strong> ${escapeHtml(
        data.upvcDetails.approxQuantityOrDimensions || "Not specified"
      )}</p>`
    );
  }

  htmlLines.push(
    `<h3>Project Description</h3>`,
    `<p>${escapeHtml(data.description).replace(/\n/g, "<br/>")}</p>`
  );

  try {
    const resend = new Resend(apiKey);
    const { data: sendResult, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject,
      html: htmlLines.join("\n"),
      ...(data.email ? { replyTo: data.email } : {}),
    });

    if (error || !sendResult?.id) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The email service did not accept your enquiry at this moment. Please reach us directly on WhatsApp (+91 76039 22493).",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: sendResult.id,
        message:
          "Thank you. Your enquiry has been sent to KVN Interiors. Our team responds during studio hours (Monday–Saturday, 10:00 AM–7:00 PM).",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to reach the email delivery provider right now. Please reach us directly on WhatsApp (+91 76039 22493).",
      },
      { status: 502 }
    );
  }
}
