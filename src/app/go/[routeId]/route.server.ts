import { NextResponse, type NextRequest } from "next/server";
import { getRoute } from "@/data/routes";
import { readConfig } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { buildPartnerUrl, isClickId, newClickId, PLACEMENTS, type Placement } from "@/lib/attribution";
import { logReferralClick } from "@/lib/click-log";
import { isLocale, routePath } from "@/lib/pages";

export const dynamic = "force-dynamic";

/**
 * Referral handoff: /go/<routeId>/?lang=en&placement=hero[&cid=<10-char click ID>]
 * Logs a referral click (no personal data) and redirects to the partner with a sub-ID.
 * If the route has no verified partner (and no demo fixture), sends the traveler back
 * to the route page instead of a broken or fake booking flow.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ routeId: string }> }) {
  const { routeId } = await params;
  const route = getRoute(routeId);
  const langParam = req.nextUrl.searchParams.get("lang") ?? "en";
  const locale = isLocale(langParam) ? langParam : "en";
  const placementParam = req.nextUrl.searchParams.get("placement") ?? "panel";
  const placement: Placement = (PLACEMENTS as readonly string[]).includes(placementParam)
    ? (placementParam as Placement)
    : "panel";

  // Read env at request time so the handoff follows the deployed config. Behind a reverse proxy
  // req.url is the internal address (e.g. localhost:3000), so redirects use SITE_URL when it is set.
  const cfg = readConfig();
  const base = cfg.siteUrl ?? req.nextUrl.origin;
  if (!route) {
    return noindex(NextResponse.redirect(new URL(`${base}/${locale}/`), 302));
  }

  const booking = resolveBooking(route, cfg);
  // AtlasTaxiTransfers's own routes are booked on WhatsApp/phone from the page itself; unbookable routes too.
  if (booking.state === "unavailable" || booking.state === "direct") {
    return noindex(NextResponse.redirect(new URL(`${base}${routePath(route, locale)}`), 302));
  }

  // The booking button sends its own click ID (cid) so the analytics event, this log and the
  // partner report share one join key. Anything else (no JavaScript, bad value) gets a fresh one.
  const cidParam = req.nextUrl.searchParams.get("cid");
  const clickId = isClickId(cidParam) ? cidParam : newClickId();
  const target = buildPartnerUrl({
    partner: booking.partner,
    offer: booking.offer,
    ctx: { routeId: route.id, locale, placement, clickId },
    prefill: {
      date: req.nextUrl.searchParams.get("date") ?? undefined,
      passengers: req.nextUrl.searchParams.get("passengers") ?? undefined,
      returnTrip: req.nextUrl.searchParams.get("return") ?? undefined,
    },
    origin: `${base}/`,
  });

  await logReferralClick({
    click_id: clickId,
    sub_id: target.searchParams.get(booking.partner.tracking.subIdParam) ?? "",
    route_id: route.id,
    lang: locale,
    placement,
    partner_id: booking.partner.id,
    booking_state: cfg.qaFixtureLaunch ? "fixture" : booking.state,
    created_at: new Date().toISOString(),
  });

  return noindex(NextResponse.redirect(target, 302));
}

function noindex(res: NextResponse): NextResponse {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
