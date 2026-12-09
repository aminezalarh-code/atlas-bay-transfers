#!/usr/bin/env tsx
/**
 * Monthly revenue reconciliation — landing page → partner commission.
 *
 *   npx tsx scripts/revenue/reconcile.ts \
 *     --clicks  clicks.jsonl            (server log lines {"type":"referral_click",...} or a JSON array)
 *     --report  partner-report.csv      (partner report mapped to the standard columns, see README)
 *     [--search search-console.csv]     (columns: page,date,impressions,clicks[,query]) — Search Console export
 *     [--visits organic-visits.csv]     (columns: page,date,visits)
 *     [--from 2027-01-01 --to 2027-01-31] (inclusive date range for traffic and clicks)
 *     [--out    report.md]
 *
 * Keep real exports in internal/ (git-ignored). Never commit partner reports.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { reconcile, toMarkdown, type ClickRow, type ReportRow, type SearchRow, type VisitRow } from "@/lib/revenue";

const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};

function csv(path: string): Record<string, string>[] {
  const lines = readFileSync(path, "utf8").replace(/^﻿/, "").trim().split(/\r?\n/).filter((l) => !l.startsWith("#"));
  const split = (line: string) => {
    const out: string[] = [];
    let cur = "";
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') q = false;
        else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { out.push(cur); cur = ""; }
      else cur += ch;
    }
    out.push(cur);
    return out;
  };
  const [head, ...rows] = lines;
  const cols = split(head).map((c) => c.trim());
  return rows.map((r) => Object.fromEntries(split(r).map((v, i) => [cols[i], v.trim()])));
}

function clicks(path: string): ClickRow[] {
  const text = readFileSync(path, "utf8").trim();
  const items = text.startsWith("[") ? JSON.parse(text) : text.split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
  return items.filter((c: { type?: string }) => !c.type || c.type === "referral_click");
}

const clicksPath = arg("clicks");
const reportPath = arg("report");
if (!clicksPath || !reportPath) {
  console.error("Usage: npx tsx scripts/revenue/reconcile.ts --clicks <file> --report <file> [--search <file>] [--visits <file>] [--out <file>]");
  process.exit(1);
}

const report: ReportRow[] = csv(reportPath).map((r) => ({
  partner_id: r.partner_id,
  partner_booking_ref: r.partner_booking_ref,
  raw_sub_id: r.raw_sub_id,
  status: r.status as ReportRow["status"],
  commission_amount: Number(r.commission_amount || 0),
  commission_currency: r.commission_currency || r.currency || "",
  commission_status: (r.commission_status || "none") as ReportRow["commission_status"],
  report_period: r.report_period,
  is_test: r.is_test === "true" || r.is_test === "1",
  click_id: r.click_id || undefined,
}));
const search: SearchRow[] | undefined = arg("search")
  ? csv(arg("search")!).map((r) => ({ page: r.page, date: r.date || undefined, query: r.query || undefined, impressions: Number(r.impressions || 0), clicks: Number(r.clicks || 0) }))
  : undefined;
const visits: VisitRow[] | undefined = arg("visits") ? csv(arg("visits")!).map((r) => ({ page: r.page, date: r.date || undefined, visits: Number(r.visits || 0) })) : undefined;

const result = reconcile({ clicks: clicks(clicksPath), report, search, visits, from: arg("from"), to: arg("to") });
const md = toMarkdown(result, `AtlasTaxiTransfers revenue funnel — ${reportPath}`);
const out = arg("out");
if (out) writeFileSync(out, md);
console.log(md);
