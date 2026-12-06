import { describe, expect, it } from "vitest";
import { buildPartnerUrl, buildSubId, isClickId, newClickId, parseSubId, partnerSubId, PLACEMENTS } from "@/lib/attribution";
import { SLUG_OFFER_URL, SLUG_PARTNER, slugOffer } from "./fixtures/slug-partner";
import { FIXTURE_PARTNER } from "@/data/partners";
import type { Partner } from "@/types";

const ctx = { routeId: "aga-taghazout", locale: "fr" as const, placement: "hero" as const, clickId: "abc123xyz0" };

describe("sub-ID", () => {
  it("encodes language, route, placement and click ID, and parses back", () => {
    const subId = buildSubId(ctx);
    expect(subId).toBe("ab.fr.aga-taghazout.hero.abc123xyz0");
    expect(parseSubId(subId)).toEqual({ locale: "fr", routeId: "aga-taghazout", placement: "hero", clickId: "abc123xyz0" });
  });

  it("respects the partner's max length but keeps language and click ID", () => {
    const subId = buildSubId({ ...ctx, routeId: "a-very-long-route-identifier-for-testing" }, 32);
    expect(subId.length).toBeLessThanOrEqual(32);
    expect(subId.startsWith("ab.fr.")).toBe(true);
    expect(subId.endsWith(".hero.abc123xyz0")).toBe(true);
  });

  it("strips characters that could carry free text", () => {
    expect(buildSubId({ ...ctx, routeId: "AGA Taghazout?email=x@y.z" })).toBe("ab.fr.agataghazoutemailxyz.hero.abc123xyz0");
  });

  it("generates random 10-char base36 click IDs", () => {
    expect(newClickId()).toMatch(/^[a-z0-9]{10}$/);
  });
});

describe("partner URL for one route direction", () => {
  const partner: Partner = {
    ...FIXTURE_PARTNER,
    status: "verified",
    tracking: {
      subIdParam: "sub_id",
      subIdMaxLength: 64,
      permittedParams: ["sub_id", "lang", "date", "pax"],
      prefill: { date: "date", passengers: "pax" },
    },
  };
  const offer = {
    bookingUrl: "https://partner.example/quote/agadir-airport/taghazout?utm_source=partner-own",
    referral: { param: "aid", id: "ATLAS42" },
  };

  it("uses the route-specific link, adds the referral ID and keeps the partner's own params", () => {
    const url = buildPartnerUrl({ partner, offer, ctx, origin: "http://localhost:3000/" });
    expect(url.origin + url.pathname).toBe("https://partner.example/quote/agadir-airport/taghazout");
    expect(url.searchParams.get("aid")).toBe("ATLAS42");
    expect(url.searchParams.get("utm_source")).toBe("partner-own");
    expect(url.searchParams.get("sub_id")).toBe("ab.fr.aga-taghazout.hero.abc123xyz0");
  });

  it("never overwrites a referral ID already in the partner's link", () => {
    const url = buildPartnerUrl({
      partner,
      offer: { ...offer, bookingUrl: "https://partner.example/q?aid=THEIRS" },
      ctx,
      origin: "x:/",
    });
    expect(url.searchParams.get("aid")).toBe("THEIRS");
  });

  it("passes prefill fields only when valid and supported", () => {
    const ok = buildPartnerUrl({ partner, offer, ctx, origin: "x:/", prefill: { date: "2027-03-14", passengers: "4" } });
    expect(ok.searchParams.get("date")).toBe("2027-03-14");
    expect(ok.searchParams.get("pax")).toBe("4");
    const bad = buildPartnerUrl({ partner, offer, ctx, origin: "x:/", prefill: { date: "next friday", passengers: "999" } });
    expect(bad.searchParams.has("date")).toBe(false);
    expect(bad.searchParams.has("pax")).toBe(false);
    const unsupported = buildPartnerUrl({ partner: FIXTURE_PARTNER, offer, ctx, origin: "x:/", prefill: { passengers: "4" } });
    expect(unsupported.searchParams.has("pax")).toBe(false);
  });

  it("resolves relative demo links under a sub-path (GitHub Pages)", () => {
    const url = buildPartnerUrl({
      partner: FIXTURE_PARTNER,
      offer: { bookingUrl: "demo-partner/?route=aga-taghazout", referral: { param: "aid", id: "ATLASBAY-DEMO" } },
      ctx,
      origin: "https://user.github.io/atlas-bay-transfers/",
    });
    expect(url.pathname).toBe("/atlas-bay-transfers/demo-partner/");
    expect(url.searchParams.get("route")).toBe("aga-taghazout");
    expect(url.searchParams.get("aid")).toBe("ATLASBAY-DEMO");
  });
});

describe("sub-ID format per partner (letters, digits and underscores only)", () => {
  it("encodes ab_<lang>_<route_id>_<placement>_<clickId> and parses back to the real route ID", () => {
    const subId = buildSubId(ctx, 64, "alnum_underscore");
    expect(subId).toBe("ab_fr_aga_taghazout_hero_abc123xyz0");
    expect(subId).toMatch(/^[A-Za-z0-9_]+$/);
    expect(parseSubId(subId)).toEqual({ locale: "fr", routeId: "aga-taghazout", placement: "hero", clickId: "abc123xyz0" });
  });

  it("round-trips every placement, including hub_list which itself contains an underscore", () => {
    for (const placement of PLACEMENTS) {
      for (const routeId of ["aga-agadir", "taghazout-aga", "marrakech-rak", "fez-ifrane", "cmn-marrakech"]) {
        const c = { ...ctx, routeId, placement, locale: "en" as const };
        expect(parseSubId(buildSubId(c, 64, "alnum_underscore")), `${routeId} ${placement}`).toEqual({
          locale: "en",
          routeId,
          placement,
          clickId: "abc123xyz0",
        });
      }
    }
  });

  it("truncates the route part only, keeping language, placement and click ID parsable", () => {
    const subId = buildSubId({ ...ctx, routeId: "a-very-long-route-identifier-for-testing" }, 32, "alnum_underscore");
    expect(subId.length).toBeLessThanOrEqual(32);
    expect(subId).toMatch(/^[A-Za-z0-9_]+$/);
    expect(parseSubId(subId)).toMatchObject({ locale: "fr", placement: "hero", clickId: "abc123xyz0" });
  });

  it("strips anything that is not a letter, digit or underscore", () => {
    expect(buildSubId({ ...ctx, routeId: "AGA Taghazout?email=x@y.z" }, 64, "alnum_underscore")).toBe(
      "ab_fr_agataghazoutemailxyz_hero_abc123xyz0",
    );
  });

  it("keeps the dotted format for the demo partner and rejects malformed values", () => {
    expect(FIXTURE_PARTNER.tracking.subIdFormat ?? "dotted").toBe("dotted");
    expect(partnerSubId(FIXTURE_PARTNER.tracking, ctx)).toBe("ab.fr.aga-taghazout.hero.abc123xyz0");
    expect(parseSubId("ab_fr_aga_taghazout_nowhere_abc")).toBeNull();
    expect(parseSubId("xx_fr_aga_hero_abc")).toBeNull();
  });

  it("reads our sub-ID when the partner report prefixes it with their marker", () => {
    const expected = { locale: "fr", routeId: "aga-taghazout", placement: "hero", clickId: "abc123xyz0" };
    expect(parseSubId("12345.ab_fr_aga_taghazout_hero_abc123xyz0")).toEqual(expected);
    expect(parseSubId("12345.ab.fr.aga-taghazout.hero.abc123xyz0")).toEqual(expected);
    expect(parseSubId("12345.notours")).toBeNull();
    expect(parseSubId("12345_AB_FR_AGA_TAGHAZOUT_HERO_ABC123XYZ0")).toEqual(expected);
    expect(parseSubId("  AB.FR.AGA-TAGHAZOUT.HERO.ABC123XYZ0 ")).toEqual(expected);
  });

  it("accepts only well-formed click IDs from the browser", () => {
    expect(isClickId("abc123xyz0")).toBe(true);
    expect(isClickId("ABC123XYZ0")).toBe(false);
    expect(isClickId("abc")).toBe(false);
    expect(isClickId("a@b.c/defgh")).toBe(false);
    expect(isClickId(null)).toBe(false);
  });
});

describe("live-quote deep link to a route page (slug in the path)", () => {
  const offer = slugOffer();

  it("keeps the exact route page, adds referral, currency and the underscore sub-ID", () => {
    const url = buildPartnerUrl({ partner: SLUG_PARTNER, offer, ctx, origin: "http://localhost:3000/" });
    expect(url.origin + url.pathname).toBe(SLUG_OFFER_URL);
    expect(url.searchParams.get("marker")).toBe("QA-MARKER");
    expect(url.searchParams.get("cur")).toBe("EUR");
    expect(url.searchParams.get("sub_id")).toBe("ab_fr_aga_taghazout_hero_abc123xyz0");
    expect(url.searchParams.has("lang")).toBe(false); // not on this partner's allow-list
  });

  it("keeps a currency already written in the booking link (cur=EUR survives)", () => {
    const url = buildPartnerUrl({
      partner: { ...SLUG_PARTNER, tracking: { ...SLUG_PARTNER.tracking, currencyParam: undefined, permittedParams: ["sub_id"] } },
      offer: { ...offer, bookingUrl: `${SLUG_OFFER_URL}?cur=EUR` },
      ctx,
      origin: "x:/",
    });
    expect(url.searchParams.get("cur")).toBe("EUR");
    expect(url.searchParams.getAll("cur")).toHaveLength(1);
  });

  it("never overwrites the link's own currency and only adds one if allow-listed", () => {
    const own = buildPartnerUrl({ partner: SLUG_PARTNER, offer: { ...offer, bookingUrl: `${SLUG_OFFER_URL}?cur=MAD` }, ctx, origin: "x:/" });
    expect(own.searchParams.getAll("cur")).toEqual(["MAD"]);
    const notAllowed = buildPartnerUrl({
      partner: { ...SLUG_PARTNER, tracking: { ...SLUG_PARTNER.tracking, permittedParams: ["sub_id"] } },
      offer,
      ctx,
      origin: "x:/",
    });
    expect(notAllowed.searchParams.has("cur")).toBe(false);
  });

  it("gives the analytics event the same sub-ID as the partner link", () => {
    const url = buildPartnerUrl({ partner: SLUG_PARTNER, offer, ctx, origin: "x:/" });
    expect(partnerSubId(SLUG_PARTNER.tracking, ctx)).toBe(url.searchParams.get(SLUG_PARTNER.tracking.subIdParam));
  });
});

describe("affiliate short link per language (referral already embedded)", () => {
  // FIXTURE: placeholder short links, shaped like an affiliate network's tracking links.
  const partner: Partner = {
    ...FIXTURE_PARTNER,
    status: "verified",
    tracking: { subIdParam: "sub_id", subIdMaxLength: 4096, subIdFormat: "alnum_underscore", permittedParams: ["sub_id"] },
  };
  const offer = {
    bookingUrl: "https://short.example/EN-OUT",
    bookingUrlByLocale: { en: "https://short.example/EN-OUT", fr: "https://short.example/FR-OUT" },
  };

  it("uses the link of the page language and adds only our sub-ID", () => {
    const fr = buildPartnerUrl({ partner, offer, ctx, origin: "x:/" });
    expect(fr.origin + fr.pathname).toBe("https://short.example/FR-OUT");
    expect([...fr.searchParams.keys()]).toEqual(["sub_id"]);
    expect(fr.searchParams.get("sub_id")).toBe("ab_fr_aga_taghazout_hero_abc123xyz0");
    const en = buildPartnerUrl({ partner, offer, ctx: { ...ctx, locale: "en" }, origin: "x:/" });
    expect(en.origin + en.pathname).toBe("https://short.example/EN-OUT");
    expect(en.searchParams.get("sub_id")).toBe("ab_en_aga_taghazout_hero_abc123xyz0");
  });

  it("falls back to the main link when a language has none", () => {
    const url = buildPartnerUrl({ partner, offer: { bookingUrl: "https://short.example/ANY" }, ctx, origin: "x:/" });
    expect(url.origin + url.pathname).toBe("https://short.example/ANY");
    expect(url.searchParams.has("marker")).toBe(false);
  });
});
