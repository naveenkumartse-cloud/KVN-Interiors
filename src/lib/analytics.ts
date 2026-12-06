export type AnalyticsEvent =
  | { name: "page_view"; payload: { route: string } }
  | {
      name: "service_explore";
      payload: { service: "interiors" | "upvc" | "combined" };
    }
  | {
      name: "portfolio_engage";
      payload: {
        action: "filter" | "load_more" | "view_project";
        category: string;
        slug?: string;
      };
    }
  | {
      name: "cta_click";
      payload: { location: string; label: string; destination: string };
    }
  | {
      name: "whatsapp_click";
      payload: { location: string; context: string };
    }
  | {
      name: "form_start";
      payload: { serviceType: string };
    }
  | {
      name: "form_validation_error";
      payload: { fieldCount: number };
    }
  | {
      name: "enquiry_submitted";
      payload: { serviceType: "interiors" | "upvc" | "both" };
    };

/**
 * Implementation-neutral zero-PII conversion event hook.
 * No third-party analytics SDK is bundled until the owner approves a provider.
 */
export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV === "development") {
    // Kept strictly free of PII (never logs names, phones, emails, or descriptions).
    console.debug("[KVN Analytics]", event.name, event.payload);
  }
}
