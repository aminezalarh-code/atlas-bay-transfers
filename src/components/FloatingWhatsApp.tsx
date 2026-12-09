"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { ChatIcon } from "@/components/Icons";

/**
 * Phones only: a round WhatsApp button that appears once the visitor has scrolled past the booking box,
 * so booking stays one tap away anywhere on the page. Plain wa.me link (no prefilled text) like the header.
 */
export function FloatingWhatsApp({ href, label, lang, pageType }: { href: string; label: string; lang: "en" | "fr"; pageType: "home" | "driver" }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={href}
      rel="nofollow noopener"
      target="_blank"
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => track("whatsapp_booking_clicked", { route_id: "floating", lang, page_type: pageType, placement: "floating", booking_state: "direct" })}
      className={`fixed bottom-4 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift ring-4 ring-white transition duration-300 hover:scale-105 lg:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <ChatIcon className="h-7 w-7" />
    </a>
  );
}
