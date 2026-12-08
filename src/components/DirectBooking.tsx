"use client";

import { track } from "@/lib/analytics";

interface Props {
  whatsappHref: string;
  telHref: string;
  whatsappLabel: string;
  callLabel: string;
  routeId: string;
  lang: "en" | "fr";
  pageType: "hub" | "route";
  placement: string;
  /** Sticky mobile bar: two equal buttons side by side. */
  compact?: boolean;
}

/**
 * Direct booking with Atlas Bay: WhatsApp (prefilled trip message) and a phone call.
 * Analytics events carry only page/route metadata, never what the traveler types in WhatsApp.
 */
export function DirectBooking(props: Props) {
  const { whatsappHref, telHref, whatsappLabel, callLabel, routeId, lang, pageType, placement, compact } = props;
  const meta = { route_id: routeId, lang, page_type: pageType, placement, booking_state: "direct" };
  return (
    <div className={compact ? "grid grid-cols-[2fr_1fr] gap-2" : "grid gap-2 sm:flex sm:flex-wrap"}>
      <a
        href={whatsappHref}
        rel="nofollow noopener"
        target="_blank"
        onClick={() => track("whatsapp_booking_clicked", meta)}
        className={`flex min-h-13 items-center justify-center rounded-xl bg-clay-600 font-bold text-white shadow-sm hover:bg-clay-700 ${compact ? "px-3 text-base" : "px-6 text-lg"}`}
      >
        {whatsappLabel}
      </a>
      <a
        href={telHref}
        onClick={() => track("phone_booking_clicked", meta)}
        className={`flex min-h-13 items-center justify-center rounded-xl border-2 border-ocean-700 bg-white font-bold text-ocean-800 hover:bg-ocean-50 ${compact ? "px-3 text-base" : "px-6 text-lg"}`}
      >
        {callLabel}
      </a>
    </div>
  );
}
