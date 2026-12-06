import { describe, expect, it } from "vitest";
import { buildPartnerUrl, buildSubId, newClickId, parseSubId } from "@/lib/attribution";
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
