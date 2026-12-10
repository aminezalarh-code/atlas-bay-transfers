import type { Locale } from "@/types";
import { ATTRACTION_COPY as FIRST_COPY, ATTRACTION_SLUGS as FIRST_SLUGS, type AttractionCopy } from "@/content/attraction-copy";
import { MORE_ATTRACTION_COPY, MORE_ATTRACTION_SLUGS } from "@/content/attraction-copy-more";
import { EXTRA_ATTRACTION_COPY, EXTRA_ATTRACTION_SLUGS } from "@/content/attraction-copy-extra";
import { ACTIVITY_ATTRACTION_COPY, ACTIVITY_ATTRACTION_SLUGS } from "@/content/attraction-copy-activities";

/** All place-page articles: attraction-copy.ts, attraction-copy-more.ts, attraction-copy-extra.ts (places, 2026-12-10) and attraction-copy-activities.ts (activities, 2026-12-10). */
export const ATTRACTION_COPY: Record<string, Record<Locale, AttractionCopy>> = { ...FIRST_COPY, ...MORE_ATTRACTION_COPY, ...EXTRA_ATTRACTION_COPY, ...ACTIVITY_ATTRACTION_COPY };
export const ATTRACTION_SLUGS: Record<string, Record<Locale, string>> = { ...FIRST_SLUGS, ...MORE_ATTRACTION_SLUGS, ...EXTRA_ATTRACTION_SLUGS, ...ACTIVITY_ATTRACTION_SLUGS };
export type { AttractionCopy };
