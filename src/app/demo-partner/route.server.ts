import type { NextRequest } from "next/server";
import { parseSubId } from "@/lib/attribution";
import { readConfig } from "@/lib/config";

export const dynamic = "force-dynamic";

/**
 * DEMO PARTNER PAGE — test fixture only.
 * Shows what the partner would receive so attribution can be checked by eye.
 * It never confirms a booking, never asks for traveler details and never takes payment.
 * Returns 404 unless DEMO_FIXTURES=true.
 */
export async function GET(req: NextRequest) {
  if (!readConfig().demoFixtures) return new Response("Not found", { status: 404 });

  const params = [...req.nextUrl.searchParams.entries()];
  const subId = req.nextUrl.searchParams.get("sub_id") ?? "";
  const parsed = parseSubId(subId);
  const esc = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
  const rows = params.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  const parsedRows = parsed
    ? Object.entries(parsed).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")
    : `<tr><td colspan="2">sub_id missing or not in AtlasTaxiTransfers format</td></tr>`;

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>DEMO partner handoff — not a real booking</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:24px 16px;color:#1f2937;background:#fff}
.banner{background:#fef3c7;border:2px dashed #b45309;padding:16px;border-radius:8px;margin-bottom:24px}
table{border-collapse:collapse;width:100%;margin-bottom:24px}th,td{border:1px solid #d1d5db;padding:6px 10px;text-align:left;font-family:ui-monospace,monospace;font-size:14px}th{background:#f3f4f6;width:35%}</style>
</head><body>
<div class="banner" role="alert"><strong>DEMO PARTNER — TEST FIXTURE.</strong><br>
This is not a real transfer company. No ride has been booked, nothing will be charged and no traveler details are collected.
In production this link goes to a verified partner's own booking page.</div>
<h1>Parameters received by the partner</h1>
<table>${rows}</table>
<h2>Decoded AtlasTaxiTransfers sub-ID</h2>
<table>${parsedRows}</table>
<p><a href="javascript:history.back()">← Back to AtlasTaxiTransfers</a></p>
</body></html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
    },
  });
}
