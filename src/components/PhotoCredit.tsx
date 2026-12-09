import type { Locale } from "@/types";
import type { PhotoCredit as Credit } from "@/data/destination-photos";

/** Credit line required by the photo's free licence (author, licence, source; the photo is cropped and resized). */
export function PhotoCredit({ credit, locale, className = "" }: { credit: Credit; locale: Locale; className?: string }) {
  const en = locale === "en";
  return (
    <p className={`text-xs ${className}`}>
      {en ? "Photo" : "Photo"}:{" "}
      <a href={credit.source} target="_blank" rel="noopener" className="underline underline-offset-2 hover:opacity-80">
        {credit.author}
      </a>
      ,{" "}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="license noopener" className="underline underline-offset-2 hover:opacity-80">
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
      , {en ? "via Wikimedia Commons, cropped" : "via Wikimedia Commons, recadrée"}
    </p>
  );
}
