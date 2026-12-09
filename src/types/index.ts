export const LOCALES = ["en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T = string> = Record<Locale, T>;

/* ─────────────────────────── Geography ─────────────────────────── */

export type AirportCode = "AGA" | "RAK" | "CMN" | "RBA" | "FEZ" | "TNG";

export interface Airport {
  code: AirportCode;
  icao: string;
  /** Short city name used in titles: "Agadir", "Fès"/"Fes". */
  city: Localized;
  /** Full airport name: "Agadir Al Massira Airport". */
  name: Localized;
  /** Sourced facts shown on the hub (pending facts are never shown). */
  facts: Fact[];
}

/** Traits that switch on extra guidance in the route template. */
export type DestinationTrait = "medina" | "surf" | "resort_city" | "big_city";

export interface Destination {
  /** Unique per airport, used in route IDs: `${airport}-${id}` / `${id}-${airport}`. */
  id: string;
  airport: AirportCode;
  /** The airport's own city → the from-airport route is the airport hub. */
  isAirportCity: boolean;
  name: Localized;
  /** Slug fragment ("taghazout", "fes"…). */
  slug: Localized;
  traits: DestinationTrait[];
}

/* ─────────────────────────── Routes ─────────────────────────── */

export type Direction = "from_airport" | "to_airport";

/** One direction of one trip. Pages, selectors, sitemap and offers all key on Route.id. */
export interface Route {
  id: string;
  airport: AirportCode;
  destinationId: string;
  direction: Direction;
  /** True for "airport → its own city": rendered as the airport hub. */
  isHub: boolean;
  slugs: Localized;
  name: Localized;
  shortName: Localized;
  from: Localized;
  to: Localized;
  /** Route ID of the opposite direction (always exists for airport routes). */
  reverseId: string;
}

/* ─────────────────────────── Partners & offers ─────────────────────────── */

/**
 * A partner company that operates rides. AtlasTaxiTransfers only refers travelers.
 * `status: "fixture"` = test double for the handoff; never used in production.
 */
export type SubIdFormat = "dotted" | "alnum_underscore";

export interface Partner {
  id: string;
  /** verified = approved partner · testing = account approved, attribution test running · fixture = demo/QA double. */
  status: "verified" | "testing" | "fixture";
  /** Public brand name, shown on pages once confirmed. */
  name: string;
  /** Legal operator / licence details, only when confirmed in writing. */
  operator?: { legalName: string; licence?: string; country: string };
  /** Operator booking terms (source for offer terms). */
  termsUrl?: string;
  supportContact?: { email?: string; phone?: string };
  /** How the partner reads our tracking. */
  tracking: {
    /** Query parameter the partner reads as sub-ID / click reference. */
    subIdParam: string;
    /** Max sub-ID length the partner accepts (truncated safely). */
    subIdMaxLength: number;
    /**
     * Characters the partner accepts in the sub-ID (default "dotted").
     * dotted           → ab.<lang>.<routeId>.<placement>.<clickId>   (letters, digits, "-" and ".")
     * alnum_underscore → ab_<lang>_<route_id>_<placement>_<clickId>  (letters, digits and "_" only;
     *                    hyphens in the route ID become underscores). For networks such as
     *                    networks whose sub_id accepts only letters, digits and underscores.
     */
    subIdFormat?: SubIdFormat;
    /**
     * Optional query parameter the partner reads as display currency (e.g. "cur").
     * Added as `<currencyParam>=<offer.currency>` only when it is also in permittedParams
     * and the booking link does not already carry it.
     */
    currencyParam?: string;
    /** Allow-list of parameters we may add. Anything not listed is dropped. */
    permittedParams: string[];
    /** Optional fields the partner flow can pre-fill. Only these may be asked on our site. */
    prefill?: { date?: string; passengers?: string; returnTrip?: string };
  };
  source: string;
  verifiedOn: string | null;
}

export interface VehicleOption {
  vehicle: Localized;
  maxPassengers: number;
  maxSuitcases: number;
  /** Confirmed starting price for this vehicle (only in "fixed_from" offers). */
  fromPrice?: number;
}

export interface ServiceTerms {
  /** Exact meeting point, e.g. "Public arrivals hall, driver holds a name sign". */
  meetingPoint?: Localized;
  /** Free waiting time after landing (or at the hotel for to-airport trips). */
  waitingTime?: Localized;
  /** What happens if the flight is late. */
  flightDelay?: Localized;
  cancellation?: Localized;
  childSeats?: Localized;
  /** Whether and how a return trip can be booked. */
  returnBooking?: Localized;
  /** Other extras (surfboards, night fee, extra stops...). */
  extras?: Localized;
  /** Areas, hotels or surf camps served at this fare (e.g. Taghazout village, Taghazout Bay, Tamraght). */
  coverage?: Localized;
  /** Surfboard rules: allowed, how many per vehicle, fee, vehicle needed. */
  surfboards?: Localized;
}

/**
 * The commercial offer for ONE direction of ONE route.
 * Each direction is stored and verified separately (AGA → Taghazout ≠ Taghazout → AGA).
 * Only `status: "verified"` offers from a verified partner make a route bookable and indexable.
 */
export interface DirectionOffer {
  routeId: string;
  partnerId: string;
  /** verified = checked by a person · unverified = entered, not yet checked · sample = demo fixture. */
  /**
   * unverified = entered, not checked (never shown) ·
   * testing    = real tracked links, shown ONLY in a TESTING_OFFERS build (noindex) for the attribution test ·
   * verified   = partner terms + attribution confirmed: bookable in production ·
   * sample     = demo fixture.
   */
  status: "verified" | "testing" | "unverified" | "sample";
  /** Route-specific booking or quote link from the partner (may already contain their params). */
  bookingUrl: string;
  /**
   * Optional link per page language when the partner's booking pages differ by language
   * (e.g. /en/… and /fr/… quote pages, each turned into its own tracking short link).
   * Falls back to bookingUrl.
   */
  bookingUrlByLocale?: Partial<Localized>;
  /**
   * Partner referral / affiliate ID, added as `param=id` if the link does not already carry it.
   * Leave it out when the booking link already embeds the referral (e.g. an affiliate short link).
   */
  referral?: { param: string; id: string };
  /** fixed_from → confirmed starting fares · live_quote → the partner prices each trip live. */
  priceMode: "fixed_from" | "live_quote";
  pricingBasis: "per_vehicle" | "per_person";
  currency: string;
  /** Vehicle capacities (with fromPrice when priceMode is fixed_from). */
  vehicles: VehicleOption[];
  /** Operator terms for this direction; leave fields empty until confirmed. */
  terms: ServiceTerms;
  termsSource?: string;
  verifiedOn: string | null;
  /** Evidence: e.g. "Partner rate card PDF, 2027-01-12". */
  source: string;
}

/* ─────────────────────────── Facts & sources ─────────────────────────── */

/** A fact shown in the facts table. Pending facts are hidden from public pages. */
export interface Fact {
  label: Localized;
  value: Localized;
  status: "verified" | "estimate" | "pending";
  sourceId?: string;
}

export interface Source {
  id: string;
  title: string;
  url: string;
  publisher: string;
  /** Date a human actually opened and read the source. null = not yet checked. */
  checkedOn: string | null;
}

/* ─────────────────────────── Internal only ─────────────────────────── */

/** Competitor price seen during research. INTERNAL: never rendered on public pages. */
export interface CompetitorBenchmark {
  routeId: string;
  competitor: string;
  url: string;
  price: number;
  currency: string;
  basis: "per_vehicle" | "per_person" | "from_price" | "unknown";
  vehicle?: string;
  checkedOn: string;
  reliability: "page" | "search_snippet" | "anecdotal";
  notes?: string;
}
