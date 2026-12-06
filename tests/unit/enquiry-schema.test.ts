import { describe, expect, it } from "vitest";
import {
  enquiryPayloadSchema,
  escapeHtml,
  normalizePhoneDigits,
  sanitizeHeaderText,
} from "@/lib/enquiry-schema";

describe("enquiryPayloadSchema", () => {
  it("accepts a valid Home Interiors enquiry without optional email", () => {
    const result = enquiryPayloadSchema.safeParse({
      serviceType: "interiors",
      name: "Anand Krishnan",
      phone: "+91 76039 22493",
      email: "",
      preferredContact: "whatsapp",
      location: "RS Puram, Coimbatore",
      description: "Looking for modular kitchen and living room wardrobe planning.",
      interiorsDetails: {
        requirementType: "Modular Kitchen",
        propertyType: "Apartment",
      },
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("accepts a valid uPVC enquiry with approximate quantity", () => {
    const result = enquiryPayloadSchema.safeParse({
      serviceType: "upvc",
      name: "Meenakshi R",
      phone: "9842211223",
      email: "meenakshi@example.com",
      preferredContact: "email",
      location: "Vadavalli, Coimbatore",
      description: "Replacing old wooden frames with uPVC sliding doors.",
      upvcDetails: {
        scope: "Both",
        installationType: "Replacement",
        approxQuantityOrDimensions: "8 windows, 2 balcony doors",
      },
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("requires valid email when preferredContact is email", () => {
    const result = enquiryPayloadSchema.safeParse({
      serviceType: "interiors",
      name: "Suresh Kumar",
      phone: "+91 98422 00001",
      email: "",
      preferredContact: "email",
      location: "Peelamedu, Coimbatore",
      description: "Need full home interior design consultation.",
      interiorsDetails: {
        requirementType: "Full Home Interiors",
        propertyType: "Independent House / Villa",
      },
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.includes("email"))).toBe(
        true
      );
    }
  });

  it("requires both interiorsDetails and upvcDetails when serviceType is both", () => {
    const missingUpvc = enquiryPayloadSchema.safeParse({
      serviceType: "both",
      name: "Priya N",
      phone: "+91 98422 00002",
      preferredContact: "phone",
      location: "Saravanampatti, Coimbatore",
      description: "Complete new residence interiors and window installation.",
      interiorsDetails: {
        requirementType: "Full Home Interiors",
        propertyType: "Independent House / Villa",
      },
    });

    expect(missingUpvc.success).toBe(false);
  });

  it("rejects invalid phone numbers", () => {
    const result = enquiryPayloadSchema.safeParse({
      serviceType: "interiors",
      name: "Test User",
      phone: "123",
      preferredContact: "phone",
      location: "Coimbatore",
      description: "Need modular kitchen consultation.",
      interiorsDetails: {
        requirementType: "Modular Kitchen",
        propertyType: "Apartment",
      },
    });

    expect(result.success).toBe(false);
  });
});

describe("sanitization helpers", () => {
  it("normalizes formatted phone digits", () => {
    expect(normalizePhoneDigits("+91 76039-22493")).toBe("+917603922493");
  });

  it("escapes HTML special characters safely", () => {
    expect(escapeHtml(`<script>alert("x")</script> & 'test'`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;test&#39;"
    );
  });

  it("strips newlines from email header strings", () => {
    expect(sanitizeHeaderText("Hello\r\nBcc: attacker@evil.test")).toBe(
      "Hello Bcc: attacker@evil.test"
    );
  });
});
