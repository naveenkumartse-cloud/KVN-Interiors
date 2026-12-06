"use client";

import { useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { buildWhatsAppHref } from "@/data/business";
import {
  INTERIORS_REQUIREMENT_TYPES,
  PREFERRED_CONTACT_METHODS,
  PROPERTY_TYPES,
  UPVC_PROJECT_NATURES,
  UPVC_SCOPE_TYPES,
  enquiryPayloadSchema,
} from "@/lib/enquiry-schema";
import { trackEvent } from "@/lib/analytics";

type ServiceSelection = "interiors" | "upvc" | "both";
type PreferredContact = (typeof PREFERRED_CONTACT_METHODS)[number];

interface EnquiryFormProps {
  initialService?: ServiceSelection;
}

export function EnquiryForm({ initialService = "interiors" }: EnquiryFormProps) {
  const [serviceType, setServiceType] = useState<ServiceSelection>(initialService);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredContact, setPreferredContact] =
    useState<PreferredContact>("phone");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  // Interiors fields
  const [requirementType, setRequirementType] = useState<
    (typeof INTERIORS_REQUIREMENT_TYPES)[number]
  >("Full Home Interiors");
  const [propertyType, setPropertyType] =
    useState<(typeof PROPERTY_TYPES)[number]>("Apartment");

  // uPVC fields
  const [upvcScope, setUpvcScope] =
    useState<(typeof UPVC_SCOPE_TYPES)[number]>("Both");
  const [installationType, setInstallationType] =
    useState<(typeof UPVC_PROJECT_NATURES)[number]>("New Installation");
  const [approxDimensions, setApproxDimensions] = useState("");

  // Honeypot
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");
  const [hasTrackedStart, setHasTrackedStart] = useState(false);

  const statusRef = useRef<HTMLDivElement | null>(null);

  const markFormStarted = () => {
    if (!hasTrackedStart) {
      setHasTrackedStart(true);
      trackEvent({ name: "form_start", payload: { serviceType } });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setServerMessage("");

    const payload = {
      serviceType,
      name,
      phone,
      email,
      preferredContact,
      location,
      description,
      website,
      ...(serviceType === "interiors" || serviceType === "both"
        ? {
            interiorsDetails: {
              requirementType,
              propertyType,
            },
          }
        : {}),
      ...(serviceType === "upvc" || serviceType === "both"
        ? {
            upvcDetails: {
              scope: upvcScope,
              installationType,
              approxQuantityOrDimensions: approxDimensions,
            },
          }
        : {}),
    };

    const parsed = enquiryPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".") || "form";
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields before submitting.");
      trackEvent({
        name: "form_validation_error",
        payload: { fieldCount: Object.keys(fieldErrors).length },
      });
      statusRef.current?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message ??
            "We could not complete your submission right now. Please contact us directly via WhatsApp or phone."
        );
        statusRef.current?.focus();
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ??
          "Thank you. Your enquiry has been received by KVN Interiors."
      );
      trackEvent({
        name: "enquiry_submitted",
        payload: { serviceType },
      });
      statusRef.current?.focus();
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your enquiry. You can message us immediately on WhatsApp."
      );
      statusRef.current?.focus();
    }
  };

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-8 md:p-10 space-y-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-7 h-7 text-[#012549] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2 className="font-display text-2xl md:text-3xl text-[#012549]">
              Enquiry Received
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed">
              {serverMessage}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={buildWhatsAppHref(
              `Hello KVN Interiors, I just submitted an enquiry for ${
                serviceType === "both"
                  ? "Home Interiors and uPVC Windows & Doors"
                  : serviceType === "interiors"
                    ? "Home Interiors"
                    : "uPVC Windows & Doors"
              } in ${location || "Coimbatore"}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36]"
          >
            <MessageCircle className="w-4 h-4 text-[#F0B429]" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setDescription("");
              setApproxDimensions("");
            }}
            className="min-h-[46px] px-6 border border-[#E2E5EA] text-[#012549] text-sm font-medium rounded-sm hover:border-[#012549]"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      onFocus={markFormStarted}
      className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 md:p-10 space-y-8"
    >
      {/* Service Selector */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[#012549]">
          1. What can we help you with?
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(
            [
              { id: "interiors", label: "Home Interiors & Kitchen" },
              { id: "upvc", label: "uPVC Windows & Doors" },
              { id: "both", label: "Both Services" },
            ] as const
          ).map((option) => {
            const active = serviceType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setServiceType(option.id)}
                className={`min-h-[48px] px-4 text-sm font-medium rounded-sm border text-center transition-colors ${
                  active
                    ? "bg-[#012549] text-white border-[#012549]"
                    : "bg-[#FAF8F5] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Common Contact Fields */}
      <div className="space-y-5">
        <h2 className="font-display text-xl md:text-2xl text-[#012549] border-b border-[#E2E5EA] pb-2">
          2. Your Contact Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="enquiry-name"
              className="block text-sm font-medium text-[#012549]"
            >
              Full Name <span className="text-[#9A6500]">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
              className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920] focus:border-[#012549] focus:bg-[#FFFFFF]"
              placeholder="e.g. Karthik Sundaram"
            />
            {errors.name ? (
              <p id="error-name" className="text-xs text-[#B91C1C]">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="enquiry-phone"
              className="block text-sm font-medium text-[#012549]"
            >
              Phone / WhatsApp Number <span className="text-[#9A6500]">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
              className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920] tabular-nums focus:border-[#012549] focus:bg-[#FFFFFF]"
              placeholder="+91 98XXX XXXXX"
            />
            {errors.phone ? (
              <p id="error-phone" className="text-xs text-[#B91C1C]">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="enquiry-email"
              className="block text-sm font-medium text-[#012549]"
            >
              Email Address{" "}
              <span className="text-xs font-normal text-[#4B5563]">
                (Optional unless Email chosen below)
              </span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920] focus:border-[#012549] focus:bg-[#FFFFFF]"
              placeholder="name@example.com"
            />
            {errors.email ? (
              <p id="error-email" className="text-xs text-[#B91C1C]">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="enquiry-preferred"
              className="block text-sm font-medium text-[#012549]"
            >
              Preferred Contact Method <span className="text-[#9A6500]">*</span>
            </label>
            <select
              id="enquiry-preferred"
              name="preferredContact"
              value={preferredContact}
              onChange={(e) =>
                setPreferredContact(e.target.value as PreferredContact)
              }
              className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920] focus:border-[#012549] focus:bg-[#FFFFFF]"
            >
              <option value="phone">Phone Call</option>
              <option value="whatsapp">WhatsApp Message</option>
              <option value="email">Email</option>
            </select>
          </div>
        </div>
      </div>

      {/* Conditional Interiors Details */}
      {serviceType === "interiors" || serviceType === "both" ? (
        <div className="space-y-5 pt-2">
          <h2 className="font-display text-xl md:text-2xl text-[#012549] border-b border-[#E2E5EA] pb-2">
            Home Interiors Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label
                htmlFor="interiors-requirement"
                className="block text-sm font-medium text-[#012549]"
              >
                Type of Requirement <span className="text-[#9A6500]">*</span>
              </label>
              <select
                id="interiors-requirement"
                value={requirementType}
                onChange={(e) =>
                  setRequirementType(
                    e.target.value as (typeof INTERIORS_REQUIREMENT_TYPES)[number]
                  )
                }
                className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
              >
                {INTERIORS_REQUIREMENT_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="interiors-property"
                className="block text-sm font-medium text-[#012549]"
              >
                Property Type <span className="text-[#9A6500]">*</span>
              </label>
              <select
                id="interiors-property"
                value={propertyType}
                onChange={(e) =>
                  setPropertyType(
                    e.target.value as (typeof PROPERTY_TYPES)[number]
                  )
                }
                className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
              >
                {PROPERTY_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ) : null}

      {/* Conditional uPVC Details */}
      {serviceType === "upvc" || serviceType === "both" ? (
        <div className="space-y-5 pt-2">
          <h2 className="font-display text-xl md:text-2xl text-[#012549] border-b border-[#E2E5EA] pb-2">
            uPVC Windows & Doors Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label
                htmlFor="upvc-scope"
                className="block text-sm font-medium text-[#012549]"
              >
                Windows, Doors, or Both <span className="text-[#9A6500]">*</span>
              </label>
              <select
                id="upvc-scope"
                value={upvcScope}
                onChange={(e) =>
                  setUpvcScope(
                    e.target.value as (typeof UPVC_SCOPE_TYPES)[number]
                  )
                }
                className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
              >
                {UPVC_SCOPE_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="upvc-nature"
                className="block text-sm font-medium text-[#012549]"
              >
                Installation Type <span className="text-[#9A6500]">*</span>
              </label>
              <select
                id="upvc-nature"
                value={installationType}
                onChange={(e) =>
                  setInstallationType(
                    e.target.value as (typeof UPVC_PROJECT_NATURES)[number]
                  )
                }
                className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
              >
                {UPVC_PROJECT_NATURES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="upvc-dimensions"
              className="block text-sm font-medium text-[#012549]"
            >
              Approximate Quantity or Dimensions{" "}
              <span className="text-xs font-normal text-[#4B5563]">
                (Optional)
              </span>
            </label>
            <input
              id="upvc-dimensions"
              type="text"
              value={approxDimensions}
              onChange={(e) => setApproxDimensions(e.target.value)}
              className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
              placeholder="e.g. 6 bedroom windows, 1 patio sliding door (~8x7 ft)"
            />
          </div>
        </div>
      ) : null}

      {/* Common Project Location & Description */}
      <div className="space-y-5 pt-2">
        <h2 className="font-display text-xl md:text-2xl text-[#012549] border-b border-[#E2E5EA] pb-2">
          3. Location & Project Summary
        </h2>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-location"
            className="block text-sm font-medium text-[#012549]"
          >
            Site Location / Neighbourhood <span className="text-[#9A6500]">*</span>
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "error-location" : undefined}
            className="w-full min-h-[46px] px-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
            placeholder="e.g. Vadavalli, Coimbatore"
          />
          {errors.location ? (
            <p id="error-location" className="text-xs text-[#B91C1C]">
              {errors.location}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-description"
            className="block text-sm font-medium text-[#012549]"
          >
            Project Description <span className="text-[#9A6500]">*</span>
          </label>
          <textarea
            id="enquiry-description"
            name="description"
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "error-description" : undefined
            }
            className="w-full p-3.5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm text-base text-[#141920]"
            placeholder="Share your rooms, timeline expectations, or any measurements you already have."
          />
          {errors.description ? (
            <p id="error-description" className="text-xs text-[#B91C1C]">
              {errors.description}
            </p>
          ) : null}
        </div>
      </div>

      {/* Honeypot Field (hidden from real users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Status & Error Banner */}
      {status === "error" && serverMessage ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-sm p-4 space-y-2"
        >
          <div className="flex items-start gap-2.5 text-sm font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{serverMessage}</span>
          </div>
          <p className="text-xs text-[#7F1D1D]">
            Prefer immediate assistance?{" "}
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              Message us directly on WhatsApp (+91 76039 22493)
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#4B5563] max-w-[44ch]">
          Need to share floor plans or photos? Send them straight to our team on
          WhatsApp after submitting or via direct chat.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36] disabled:opacity-60 transition-colors cursor-pointer shrink-0"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <span>Submit Enquiry</span>
          )}
        </button>
      </div>
    </form>
  );
}
