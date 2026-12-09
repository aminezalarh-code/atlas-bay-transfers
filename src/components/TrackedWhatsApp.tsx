"use client";

import type { ReactNode } from "react";
import { track, type EventProps } from "@/lib/analytics";

/** WhatsApp link with a prefilled message that logs a `whatsapp_booking_clicked` event (no personal data). */
export function TrackedWhatsApp({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: EventProps;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="nofollow noopener" className={className} onClick={() => track("whatsapp_booking_clicked", event)}>
      {children}
    </a>
  );
}
