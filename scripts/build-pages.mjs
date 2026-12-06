#!/usr/bin/env node
/**
 * Static build for GitHub Pages → ./out
 *   STATIC_EXPORT=true is forced; set BASE_PATH (e.g. /atlas-bay-transfers), SITE_URL,
 *   SITE_INDEXABLE and DEMO_FIXTURES in the environment (see .github/workflows/pages.yml).
 */
import { execSync } from "node:child_process";
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";

const env = { ...process.env, STATIC_EXPORT: "true" };
execSync("npx next build", { stdio: "inherit", env });

// "/" → English home (no server redirects on static hosting).
writeFileSync(
  "out/index.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=en/"><link rel="canonical" href="en/"><title>Atlas Bay Transfers</title></head>
<body><a href="en/">Atlas Bay Transfers — English</a> · <a href="fr/">Français</a></body></html>\n`,
);
// Serve folders such as _next/ as-is.
writeFileSync("out/.nojekyll", "");
// The demo partner page exists only in demo builds.
if (env.DEMO_FIXTURES === "true") {
  mkdirSync("out/demo-partner", { recursive: true });
  copyFileSync("scripts/demo-partner.html", "out/demo-partner/index.html");
}
console.log("GitHub Pages build ready in ./out");
