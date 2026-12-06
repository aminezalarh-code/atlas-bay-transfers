"use client";

import type { DirectionOffer, Partner } from "@/types";
import { track } from "@/lib/analytics";
import { buildPartnerUrl, newClickId, type Placement } from "@/lib/attribution";

interface Props {
  href: string;
  label: string;
  routeId: string;
  lang: "en" | "fr";
  pageType: "hub" | "route";
  partnerId: string;
  placement: Placement;
  bookingState: string;
  /**
   * Static hosting only (GitHub Pages): no /go/ server route, so the partner URL
   * and sub-ID are built here on click. Same attribution rules as the server handoff.
   */
  staticHandoff?: { partner: Partner; offer: Pick<DirectionOffer, "bookingUrl" | "referral"> };
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** The main conversion action. In server mode the /go/ handler also logs the click. */
export function BookingButton(props: Props) {
  const { href, label, routeId, lang, pageType, partnerId, placement, bookingState, staticHandoff } = props;
  return (
    <a
      href={href}
      rel="nofollow sponsored"
      onClick={(e) => {
        track("partner_booking_clicked", {
          route_id: routeId,
          lang,
          page_type: pageType,
          partner_id: partnerId,
          placement,
          booking_state: bookingState,
        });
        if (!staticHandoff) return;
        e.preventDefault();
        const url = buildPartnerUrl({
          partner: staticHandoff.partner,
          offer: staticHandoff.offer,
          ctx: { routeId, locale: lang, placement, clickId: newClickId() },
          origin: `${window.location.origin}${BASE_PATH}/`,
        });
        window.location.assign(url.toString());
      }}
      className="flex min-h-13 w-full items-center justify-center rounded-xl bg-clay-600 px-6 text-lg font-bold text-white shadow-sm hover:bg-clay-700 sm:w-auto"
    >
      {label} <span aria-hidden="true" className="ml-2">→</span>
    </a>
  );
}
