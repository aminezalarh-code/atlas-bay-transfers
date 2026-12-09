/**
 * Client-side analytics events. Props are limited to page/route metadata:
 * never put names, emails, phone numbers, flight numbers or free text here.
 * Works with Plausible (if configured) and pushes to window.dataLayer for any tag manager.
 */
export type AnalyticsEvent = "route_page_viewed" | "partner_booking_clicked" | "whatsapp_booking_clicked" | "phone_booking_clicked";

export interface EventProps {
  route_id: string;
  lang: string;
  page_type: "home" | "hub" | "route" | "driver" | "town" | "destination" | "attraction";
  partner_id?: string;
  placement?: string;
  booking_state?: string;
  /** partner_booking_clicked only: random click ID, the same one sent to the partner inside sub_id. */
  click_id?: string;
  /** partner_booking_clicked only: the exact sub-ID the partner receives (joins partner reports to clicks). */
  sub_id?: string;
}

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: AnalyticsEvent, props: EventProps): void {
  if (typeof window === "undefined") return;
  const clean = Object.fromEntries(
    Object.entries(props).filter(([, v]) => typeof v === "string" && v.length > 0),
  ) as Record<string, string>;
  window.plausible?.(event, { props: clean });
  (window.dataLayer ??= []).push({ event, ...clean });
}
