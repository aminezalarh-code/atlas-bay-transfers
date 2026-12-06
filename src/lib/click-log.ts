import "server-only";

/**
 * Server-side referral click log.
 * Writes to Supabase (table referral_clicks, see supabase/schema.sql) when
 * SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set; always writes one JSON line to stdout.
 * No IP address, user agent or other personal data is stored.
 */
export interface ReferralClick {
  click_id: string;
  sub_id: string;
  route_id: string;
  lang: string;
  placement: string;
  partner_id: string;
  booking_state: "live" | "demo" | "testing" | "fixture";
  created_at: string;
}

export async function logReferralClick(click: ReferralClick): Promise<void> {
  console.log(JSON.stringify({ type: "referral_click", ...click }));

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/referral_clicks`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(click),
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) console.error(`referral_click insert failed: ${res.status}`);
  } catch (err) {
    // Never block the traveler's redirect because logging failed.
    console.error("referral_click insert error", err instanceof Error ? err.message : err);
  }
}
