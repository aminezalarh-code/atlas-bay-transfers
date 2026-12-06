"use client";

import { track } from "@/lib/analytics";

interface Props {
  href: string;
  label: string;
  routeId: string;
  lang: string;
  pageType: "hub" | "route";
  partnerId: string;
  placement: string;
  bookingState: string;
}

/** The main conversion action. The /go/ handler logs the referral click server-side too. */
export function BookingButton({ href, label, routeId, lang, pageType, partnerId, placement, bookingState }: Props) {
  return (
    <a
      href={href}
      rel="nofollow sponsored"
      onClick={() =>
        track("partner_booking_clicked", {
          route_id: routeId,
          lang,
          page_type: pageType,
          partner_id: partnerId,
          placement,
          booking_state: bookingState,
        })
      }
      className="flex min-h-13 w-full items-center justify-center rounded-xl bg-clay-600 px-6 text-lg font-bold text-white shadow-sm hover:bg-clay-700 sm:w-auto"
    >
      {label} <span aria-hidden="true" className="ml-2">→</span>
    </a>
  );
}
