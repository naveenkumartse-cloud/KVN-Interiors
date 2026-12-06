"use client";

import Link from "next/link";
import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppHref } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FFFFFF]/95 backdrop-blur-sm border-t border-[#E2E5EA] px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#012549] border border-[#E2E5EA] rounded-sm bg-[#FAF8F5]"
        >
          <Phone className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent({
              name: "whatsapp_click",
              payload: { location: "mobile-bar", context: "quick-action" },
            })
          }
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#012549] border border-[#C68401] rounded-sm bg-[#FAF8F5]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#9A6500]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact"
          onClick={() =>
            trackEvent({
              name: "cta_click",
              payload: {
                location: "mobile-bar",
                label: "Enquire",
                destination: "/contact",
              },
            })
          }
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-white bg-[#012549] rounded-sm"
        >
          <CalendarCheck className="w-3.5 h-3.5 text-[#F0B429]" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </div>
    </div>
  );
}
