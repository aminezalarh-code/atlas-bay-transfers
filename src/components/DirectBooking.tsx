"use client";

import { track } from "@/lib/analytics";
import { ChatIcon, PhoneIcon } from "@/components/Icons";

interface Props {
  whatsappHref: string;
  telHref: string;
  whatsappLabel: string;
  callLabel: string;
  routeId: string;
  lang: "en" | "fr";
  pageType: "hub" | "route" | "town";
  placement: string;
  /** Sticky mobile bar: two equal buttons side by side. */
  compact?: boolean;
}

/**
 * Direct booking with AtlasTaxiTransfers: WhatsApp (prefilled trip message) and a phone call.
 * Analytics events carry only page/route metadata, never what the traveler types in WhatsApp.
 */
export function DirectBooking(props: Props) {
  const { whatsappHref, telHref, whatsappLabel, callLabel, routeId, lang, pageType, placement, compact } = props;
  const meta = { route_id: routeId, lang, page_type: pageType, placement, booking_state: "direct" };
  return (
    <div className={compact ? "grid grid-cols-[2fr_1fr] gap-2" : "grid gap-2"}>
      <a
        href={whatsappHref}
        rel="nofollow noopener"
        target="_blank"
        onClick={() => track("whatsapp_booking_clicked", meta)}
        className={`flex min-h-13 items-center justify-center gap-2 rounded-xl bg-clay-600 font-bold text-white shadow-soft transition hover:bg-clay-700 active:scale-[0.99] ${compact ? "px-3 text-base" : "px-5 text-lg"}`}
      >
        <ChatIcon className={`h-5 w-5 shrink-0 ${compact ? "hidden min-[400px]:block" : ""}`} />
        {whatsappLabel}
      </a>
      <a
        href={telHref}
        onClick={() => track("phone_booking_clicked", meta)}
        className={`flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-ocean-700 bg-white font-bold text-ocean-800 transition hover:bg-ocean-50 ${compact ? "px-3 text-base" : "px-5 text-lg"}`}
      >
        <PhoneIcon className={`h-5 w-5 shrink-0 ${compact ? "hidden min-[400px]:block" : ""}`} />
        {callLabel}
      </a>
    </div>
  );
}
