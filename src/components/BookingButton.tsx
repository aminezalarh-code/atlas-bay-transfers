"use client";

import type { DirectionOffer, Partner } from "@/types";
import { track } from "@/lib/analytics";
import { buildPartnerUrl, newClickId, partnerSubId, type Placement } from "@/lib/attribution";

interface Props {
  href: string;
  label: string;
  routeId: string;
  lang: "en" | "fr";
  pageType: "hub" | "route";
  partnerId: string;
  placement: Placement;
  bookingState: string;
  /** How this partner reads our sub-ID, so the analytics event carries the exact same value. */
  tracking: Pick<Partner["tracking"], "subIdMaxLength" | "subIdFormat">;
  /**
   * Static hosting only (GitHub Pages): no /go/ server route, so the partner URL
   * and sub-ID are built here on click. Same attribution rules as the server handoff.
   */
  staticHandoff?: { partner: Partner; offer: Pick<DirectionOffer, "bookingUrl" | "referral" | "currency" | "bookingUrlByLocale"> };
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The main conversion action. One click ID per click is shared by:
 * the analytics event (click_id + sub_id), the /go/ server log (cid parameter) and the partner link (sub-ID).
 */
export function BookingButton(props: Props) {
  const { href, label, routeId, lang, pageType, partnerId, placement, bookingState, tracking, staticHandoff } = props;
  return (
    <a
      href={href}
      rel="nofollow sponsored"
      onClick={(e) => {
        const clickId = newClickId();
        const ctx = { routeId, locale: lang, placement, clickId };
        track("partner_booking_clicked", {
          route_id: routeId,
          lang,
          page_type: pageType,
          partner_id: partnerId,
          placement,
          booking_state: bookingState,
          click_id: clickId,
          sub_id: partnerSubId(tracking, ctx),
        });
        if (!staticHandoff) {
          // Server mode: pass the click ID to /go/, which logs it and puts it in the partner sub-ID.
          const go = new URL(e.currentTarget.href, window.location.href);
          go.searchParams.set("cid", clickId);
          e.currentTarget.href = go.toString();
          return;
        }
        e.preventDefault();
        const url = buildPartnerUrl({
          partner: staticHandoff.partner,
          offer: staticHandoff.offer,
          ctx,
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
