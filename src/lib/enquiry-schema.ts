import { z } from "zod";

export const SERVICE_TYPES = ["interiors", "upvc", "both"] as const;
export const PREFERRED_CONTACT_METHODS = ["phone", "whatsapp", "email"] as const;

export const INTERIORS_REQUIREMENT_TYPES = [
  "Full Home Interiors",
  "Modular Kitchen",
  "Living & Bedroom Interiors",
  "Home Renovation",
  "Small Commercial Space",
] as const;

export const PROPERTY_TYPES = [
  "Apartment",
  "Independent House / Villa",
  "Small Commercial Space",
  "Renovation Property",
] as const;

export const UPVC_SCOPE_TYPES = ["Windows", "Doors", "Both"] as const;
export const UPVC_PROJECT_NATURES = [
  "New Installation",
  "Replacement",
] as const;

const trimmedString = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters.`)
    .max(max, `${label} cannot exceed ${max} characters.`);

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/[\s\-().]/g, "");
}

export const phoneSchema = z
  .string()
  .trim()
  .refine((val) => {
    const cleaned = normalizePhoneDigits(val);
    return /^\+?\d{8,15}$/.test(cleaned);
  }, "Please enter a valid 8 to 15 digit phone or WhatsApp number.");

export const optionalEmailSchema = z
  .string()
  .trim()
  .max(160, "Email cannot exceed 160 characters.")
  .refine(
    (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    "Please enter a valid email address or leave it blank."
  );

export const interiorsDetailsSchema = z.object({
  requirementType: z.enum(INTERIORS_REQUIREMENT_TYPES, {
    errorMap: () => ({ message: "Please select an interiors requirement type." }),
  }),
  propertyType: z.enum(PROPERTY_TYPES, {
    errorMap: () => ({ message: "Please select your property type." }),
  }),
});

export const upvcDetailsSchema = z.object({
  scope: z.enum(UPVC_SCOPE_TYPES, {
    errorMap: () => ({ message: "Please specify Windows, Doors, or Both." }),
  }),
  installationType: z.enum(UPVC_PROJECT_NATURES, {
    errorMap: () => ({
      message: "Please choose New Installation or Replacement.",
    }),
  }),
  approxQuantityOrDimensions: z
    .string()
    .trim()
    .max(200, "Approximate quantity or dimensions cannot exceed 200 characters.")
    .optional()
    .default(""),
});

export const enquiryPayloadSchema = z
  .object({
    serviceType: z.enum(SERVICE_TYPES, {
      errorMap: () => ({ message: "Please choose a service area." }),
    }),
    name: trimmedString(2, 100, "Full name"),
    phone: phoneSchema,
    email: optionalEmailSchema.optional().default(""),
    preferredContact: z.enum(PREFERRED_CONTACT_METHODS, {
      errorMap: () => ({ message: "Please select a preferred contact method." }),
    }),
    location: trimmedString(2, 120, "Project location"),
    description: trimmedString(10, 1500, "Project description"),
    interiorsDetails: interiorsDetailsSchema.optional(),
    upvcDetails: upvcDetailsSchema.optional(),
    // Honeypot field — must stay empty
    website: z.string().max(200).optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.preferredContact === "email" && (!data.email || data.email.trim() === "")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "Please provide an email address when Email is your preferred contact method.",
      });
    }

    if (
      (data.serviceType === "interiors" || data.serviceType === "both") &&
      !data.interiorsDetails
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["interiorsDetails", "requirementType"],
        message: "Please complete the Home Interiors details.",
      });
    }

    if (
      (data.serviceType === "upvc" || data.serviceType === "both") &&
      !data.upvcDetails
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["upvcDetails", "scope"],
        message: "Please complete the uPVC Windows & Doors details.",
      });
    }
  });

export type EnquiryPayload = z.infer<typeof enquiryPayloadSchema>;

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function sanitizeHeaderText(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}
