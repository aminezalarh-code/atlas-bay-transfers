import type { Locale } from "@/types";
import { ATTRACTION_COPY as FIRST_COPY, ATTRACTION_SLUGS as FIRST_SLUGS, type AttractionCopy } from "@/content/attraction-copy";
import { MORE_ATTRACTION_COPY, MORE_ATTRACTION_SLUGS } from "@/content/attraction-copy-more";

/** All place-page articles: the first 45 (attraction-copy.ts) and the other 64 (attraction-copy-more.ts). */
export const ATTRACTION_COPY: Record<string, Record<Locale, AttractionCopy>> = { ...FIRST_COPY, ...MORE_ATTRACTION_COPY };
export const ATTRACTION_SLUGS: Record<string, Record<Locale, string>> = { ...FIRST_SLUGS, ...MORE_ATTRACTION_SLUGS };
export type { AttractionCopy };
