import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { LOCALES } from "@/types";
import { config, origin } from "@/lib/config";
import { isLocale } from "@/lib/pages";
import "../globals.css";

export const dynamicParams = false;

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
    <html lang={lang === "en" ? "en-GB" : "fr-FR"}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        {children}
        {config.plausibleDomain && (
          <Script defer data-domain={config.plausibleDomain} src={config.plausibleSrc} strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
