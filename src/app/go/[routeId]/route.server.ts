import { NextResponse, type NextRequest } from "next/server";
import { getRoute } from "@/data/routes";
import { readConfig } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { buildPartnerUrl, newClickId, PLACEMENTS, type Placement } from "@/lib/attribution";
import { logReferralClick } from "@/lib/click-log";
import { isLocale, routePath } from "@/lib/pages";

export const dynamic = "force-dynamic";

/**
 * Referral handoff: /go/<routeId>/?lang=en&placement=hero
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

  if (!route || !route.published) {
    return noindex(NextResponse.redirect(new URL(`/${locale}/`, req.url), 302));
  }

  // Read env at request time so the handoff follows the deployed config.
  const booking = resolveBooking(route, readConfig());
  if (booking.state === "unavailable") {
    return noindex(NextResponse.redirect(new URL(routePath(route, locale), req.url), 302));
  }

  const clickId = newClickId();
  const target = buildPartnerUrl({
    partner: booking.partner,
    routeParams: booking.routeParams,
    ctx: { routeId: route.id, locale, placement, clickId },
    prefill: {
      date: req.nextUrl.searchParams.get("date") ?? undefined,
      passengers: req.nextUrl.searchParams.get("passengers") ?? undefined,
      returnTrip: req.nextUrl.searchParams.get("return") ?? undefined,
    },
    origin: `${req.nextUrl.origin}/`,
  });

  await logReferralClick({
    click_id: clickId,
    sub_id: target.searchParams.get(booking.partner.handoff.subIdParam) ?? "",
    route_id: route.id,
    lang: locale,
    placement,
    partner_id: booking.partner.id,
    booking_state: booking.state,
    created_at: new Date().toISOString(),
  });

  return noindex(NextResponse.redirect(target, 302));
}

function noindex(res: NextResponse): NextResponse {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
