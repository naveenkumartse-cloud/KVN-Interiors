import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearRateLimitBuckets } from "@/lib/rate-limit";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: sendMock,
    },
  })),
}));

import { POST } from "@/app/api/enquiry/route";

function makeRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost:3000/api/enquiry", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": "203.0.113.10",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const VALID_PAYLOAD = {
  serviceType: "interiors",
  name: "Karthik S",
  phone: "+91 76039 22493",
  email: "karthik@example.com",
  preferredContact: "phone",
  location: "Marudhamalai Adivaram, Coimbatore",
  description: "Need personalized interior design and modular kitchen planning.",
  interiorsDetails: {
    requirementType: "Modular Kitchen",
    propertyType: "Apartment",
  },
  website: "",
};

describe("POST /api/enquiry integration", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    clearRateLimitBuckets();
    sendMock.mockReset();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("rejects non-JSON content types with 415", async () => {
    const res = await POST(
      makeRequest(VALID_PAYLOAD, { "content-type": "text/plain" })
    );
    expect(res.status).toBe(415);
  });

  it("rejects oversized payloads with 413", async () => {
    const oversized = { ...VALID_PAYLOAD, description: "a".repeat(20_000) };
    const res = await POST(makeRequest(oversized));
    expect(res.status).toBe(413);
  });

  it("rejects honeypot-filled submissions without calling Resend", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    process.env.ENQUIRY_TO_EMAIL = "studio@example.com";

    const res = await POST(
      makeRequest({ ...VALID_PAYLOAD, website: "https://spam.example" })
    );
    expect(res.status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns honest 503 when Resend credentials are not configured", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.ENQUIRY_TO_EMAIL;

    const res = await POST(makeRequest(VALID_PAYLOAD));
    const json = (await res.json()) as { ok: boolean; message: string };
    expect(res.status).toBe(503);
    expect(json.ok).toBe(false);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns 200 only when Resend accepts the message with a real id", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    process.env.ENQUIRY_TO_EMAIL = "studio@example.com";
    sendMock.mockResolvedValue({ data: { id: "email_abc123" }, error: null });

    const res = await POST(makeRequest(VALID_PAYLOAD));
    const json = (await res.json()) as { ok: boolean; id?: string };
    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.id).toBe("email_abc123");
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("returns 502 if Resend returns an error instead of faking success", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    process.env.ENQUIRY_TO_EMAIL = "studio@example.com";
    sendMock.mockResolvedValue({
      data: null,
      error: { message: "Invalid domain" },
    });

    const res = await POST(makeRequest(VALID_PAYLOAD));
    const json = (await res.json()) as { ok: boolean };
    expect(res.status).toBe(502);
    expect(json.ok).toBe(false);
  });

  it("enforces rate limit after 5 requests from same IP", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    process.env.ENQUIRY_TO_EMAIL = "studio@example.com";
    sendMock.mockResolvedValue({ data: { id: "email_ok" }, error: null });

    for (let i = 0; i < 5; i += 1) {
      const okRes = await POST(makeRequest(VALID_PAYLOAD));
      expect(okRes.status).toBe(200);
    }

    const limitedRes = await POST(makeRequest(VALID_PAYLOAD));
    expect(limitedRes.status).toBe(429);
  });
});
