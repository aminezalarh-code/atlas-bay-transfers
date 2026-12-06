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

describe("partner URL", () => {
  const partner: Partner = {
    ...FIXTURE_PARTNER,
    status: "verified",
    handoff: {
      type: "deep_link",
      baseUrl: "https://partner.example/book?aid=ATLAS42&utm_source=partner-own",
      subIdParam: "sub_id",
      subIdMaxLength: 64,
      permittedParams: ["sub_id", "pickup", "dropoff", "lang", "date", "pax"],
      prefill: { date: "date", passengers: "pax" },
    },
  };

  it("preserves the partner's existing attribution parameters", () => {
    const url = buildPartnerUrl({ partner, routeParams: { pickup: "AGA" }, ctx, origin: "http://localhost:3000" });
    expect(url.searchParams.get("aid")).toBe("ATLAS42");
    expect(url.searchParams.get("utm_source")).toBe("partner-own");
    expect(url.searchParams.get("pickup")).toBe("AGA");
    expect(url.searchParams.get("sub_id")).toBe("ab.fr.aga-taghazout.hero.abc123xyz0");
    expect(url.origin).toBe("https://partner.example");
  });

  it("never adds parameters outside the allow-list or overwrites the partner's own", () => {
    const url = buildPartnerUrl({
      partner,
      routeParams: { pickup: "AGA", aid: "HIJACK", email: "someone@example.com" },
      ctx,
      origin: "http://localhost:3000",
    });
    expect(url.searchParams.get("aid")).toBe("ATLAS42");
    expect(url.searchParams.has("email")).toBe(false);
  });

  it("passes prefill fields only when valid and supported", () => {
    const ok = buildPartnerUrl({ partner, routeParams: {}, ctx, origin: "x:", prefill: { date: "2027-03-14", passengers: "4" } });
    expect(ok.searchParams.get("date")).toBe("2027-03-14");
    expect(ok.searchParams.get("pax")).toBe("4");
    const bad = buildPartnerUrl({ partner, routeParams: {}, ctx, origin: "x:", prefill: { date: "next friday", passengers: "999" } });
    expect(bad.searchParams.has("date")).toBe(false);
    expect(bad.searchParams.has("pax")).toBe(false);
    const unsupported = buildPartnerUrl({ partner: FIXTURE_PARTNER, routeParams: {}, ctx, origin: "http://localhost:3000", prefill: { date: "2027-03-14" } });
    expect(unsupported.searchParams.has("date")).toBe(false);
  });

  it("resolves the fixture partner to the local demo page", () => {
    const url = buildPartnerUrl({ partner: FIXTURE_PARTNER, routeParams: {}, ctx, origin: "http://localhost:3000" });
    expect(url.pathname).toBe("/demo-partner/");
    expect(url.searchParams.get("aid")).toBe("ATLASBAY-DEMO");
  });
});
