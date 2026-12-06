"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function RouteViewTracker(props: { routeId: string; lang: string; pageType: "hub" | "route"; bookingState: string }) {
  const { routeId, lang, pageType, bookingState } = props;
  useEffect(() => {
    track("route_page_viewed", { route_id: routeId, lang, page_type: pageType, booking_state: bookingState });
  }, [routeId, lang, pageType, bookingState]);
  return null;
}
