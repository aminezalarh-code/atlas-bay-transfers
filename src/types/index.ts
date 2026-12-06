export const LOCALES = ["en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T = string> = Record<Locale, T>;

/** Where a piece of data comes from. Samples must never reach an indexable page. */
export type DataStatus = "verified" | "sample";

export type CityId = "agadir" | "marrakech";

/**
 * A partner company that operates rides. Atlas Bay only refers travelers.
 * `status: "fixture"` = test double for the handoff; never used in production.
 */
export interface Partner {
  id: string;
  status: "verified" | "fixture";
  /** Public brand name, shown on pages once confirmed. */
  name: string;
  /** Legal operator / licence details, only when confirmed in writing. */
  operator?: { legalName: string; licence?: string; country: string };
  pricingModel: "per_vehicle" | "per_person";
  currency: string;
  supportsReturnTrip: boolean;
  termsUrl?: string;
  /** Partner's own support contact (shown only when confirmed). */
  supportContact?: { email?: string; phone?: string };
  handoff: PartnerHandoff;
  source: string;
  verifiedOn: string | null;
}

export interface PartnerHandoff {
  type: "deep_link";
  /**
   * Base URL including any attribution parameters the partner gave us (e.g. ?aid=123).
   * Those existing parameters are always preserved.
   */
  baseUrl: string;
  /** Query parameter the partner reads as sub-ID / click reference. */
  subIdParam: string;
  /** Max sub-ID length the partner accepts (truncated safely). */
  subIdMaxLength: number;
  /**
   * Allow-list of parameters we may add. Anything not listed is dropped.
   * `route` params come from Route.partnerRouteParams.
   */
  permittedParams: string[];
  /** Optional fields the partner flow can pre-fill. Only these may be asked on our site. */
  prefill?: { date?: string; passengers?: string; returnTrip?: string };
}

export interface Fare {
  vehicle: Localized;
  maxPassengers: number;
  maxSuitcases: number;
  /** Confirmed starting price for the whole vehicle (or per person if pricingModel says so). */
  fromPrice: number;
  status: DataStatus;
}

/** A fact shown in the facts table. Pending facts are hidden from public pages. */
export interface Fact {
  label: Localized;
  value: Localized;
  status: "verified" | "estimate" | "pending";
  sourceId?: string;
}

export interface Route {
  id: string;
  city: CityId;
  airportCode: "AGA" | "RAK";
  direction: "from_airport" | "to_airport" | "intercity";
  /** Localized slugs, without slashes. */
  slugs: Localized;
  /** "hub" = this route is served by the city hub page (same search intent). */
  landing: "own_page" | "hub";
  name: Localized;
  shortName: Localized;
  from: Localized;
  to: Localized;
  /** Is a page generated at all? Unpublished routes exist only in data. */
  published: boolean;
  /**
   * Partner coverage. null = no verified partner yet → honest unavailable state.
   * The fixture partner is attached at runtime only when DEMO_FIXTURES=true.
   */
  partnerId: string | null;
  /** Extra params for a route-specific deep link (must be in partner.permittedParams). */
  partnerRouteParams?: Record<string, string>;
  fares: Fare[];
  /**
   * Operator service terms, copied from the operator's own booking terms.
   * Leave a field undefined until it is confirmed: the site then says
   * "shown by the partner before you pay" instead of making a promise.
   */
  terms: ServiceTerms;
  /** Where the terms come from (e.g. the operator's terms URL or a dated email) — required once any term is set. */
  termsSource?: string;
  facts: Fact[];
  verifiedOn: string | null;
  source: string;
  /** Opposite-direction route, if any. */
  returnRouteId?: string;
}

export interface ServiceTerms {
  /** Exact meeting point, e.g. "Public arrivals hall, driver holds a name sign". */
  meetingPoint?: Localized;
  /** Free waiting time after landing, e.g. "60 minutes after landing". */
  waitingTime?: Localized;
  /** What happens if the flight is late. */
  flightDelay?: Localized;
  cancellation?: Localized;
  childSeats?: Localized;
  /** Whether and how a return trip can be booked. */
  returnBooking?: Localized;
  /** Other extras (surfboards, night fee, extra stops...). */
  extras?: Localized;
}

export interface Source {
  id: string;
  title: string;
  url: string;
  publisher: string;
  /** Date a human actually opened and read the source. null = not yet checked. */
  checkedOn: string | null;
}
