import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Figtree, Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { LOCALES } from "@/types";
import { config, origin } from "@/lib/config";
import { isLocale } from "@/lib/pages";
import "../globals.css";

export const dynamicParams = false;

// Self-hosted at build time by next/font (no request to Google from the visitor).
const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], variable: "--font-fraunces", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(origin()),
  ...(config.googleSiteVerification ? { verification: { google: config.googleSiteVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#0e5b63",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang === "en" ? "en-GB" : "fr-FR"} className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        {children}
        {config.plausibleDomain && (
          <Script defer data-domain={config.plausibleDomain} src={config.plausibleSrc} strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
