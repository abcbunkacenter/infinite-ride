/**
 * Air Passage — Service Layer
 *
 * This module is the single integration point between Air Passage UI and
 * the backend. All three functions currently return resolved mock promises.
 *
 * To wire real endpoints, replace only the bodies of the three service
 * functions below. All interfaces, return types, and call sites in
 * components remain untouched.
 *
 * Swap guide:
 *   getEmptyLegDeals()         → GET  /api/air-passage/empty-leg-deals
 *   submitEmptyLegInterest()   → POST /api/air-passage/empty-leg-interest
 *   requestLimousineDispatch() → POST /api/air-passage/limousine-dispatch
 */

import { emptyLegDeals } from "./mock-data";

// ─── Simulated network latency ────────────────────────────────────────────────

const mockDelay = (ms = 600): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ─── Generic service envelope ─────────────────────────────────────────────────
// Every service function returns ServiceResponse<T>.
// On real endpoints: unwrap from { data, error, meta }.

export interface ServiceResponse<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
  meta?: Record<string, unknown>;
}

function ok<T>(data: T, meta?: Record<string, unknown>): ServiceResponse<T> {
  return { ok: true, data, error: null, meta };
}

function fail<T>(error: string): ServiceResponse<T> {
  return { ok: false, data: null, error };
}

// ─── Domain types (API-facing shapes) ─────────────────────────────────────────
// These are what the real API would receive and return.
// They are intentionally separate from the bilingual display types in mock-data.ts.

// ── Empty Leg ──────────────────────────────────────────────────────────────────

/** Query params for filtering the empty leg deal list. All fields optional. */
export interface EmptyLegFilter {
  originCode?:      string;   // IATA airport code, e.g. "HND"
  destinationCode?: string;   // IATA airport code, e.g. "ASJ"
  aircraftClass?:   string;   // e.g. "Light Jet", "Very Light Jet"
  dateFrom?:        string;   // ISO date string "YYYY-MM-DD"
  dateTo?:          string;
  minSeats?:        number;
}

/** A single empty leg deal as returned by the API. */
export interface EmptyLegDealRecord {
  id:               string;
  originCode:       string;
  originCity:       string;
  destinationCode:  string;
  destinationCity:  string;
  departureDate:    string;   // ISO date string
  departureTime:    string;   // "HH:mm"
  aircraft:         string;
  aircraftClass:    string;
  seatsAvailable:   number;
  totalSeats:       number;
  pricePerSeatJPY:  number;
  flightDurationMin: number;
  status:           "available" | "limited" | "filling";
  tags:             string[];
}

/** Payload for expressing interest in a specific empty leg deal. */
export interface EmptyLegInterestRequest {
  dealId:             string;
  memberNote?:        string;
  preferredContact?:  "email" | "phone" | "in-app";
  seatCount?:         number;   // how many seats the member wants
}

/** Confirmation returned after submitting interest. */
export interface EmptyLegInterestResult {
  referenceId:  string;
  status:       "received" | "pending-review" | "waitlisted";
  message:      string;
  dealId:       string;
  submittedAt:  string;        // ISO datetime
}

// ── Limousine Dispatch ─────────────────────────────────────────────────────────

/** Payload for requesting a limousine dispatch. */
export interface LimousineDispatchRequest {
  serviceClass:     "executive-sedan" | "luxury-van" | "grand-cabin";
  pickupAddress:    string;
  dropoffAddress:   string;
  airportCode?:     string;    // IATA code if drop-off is an airport
  pickupDate:       string;    // ISO date string "YYYY-MM-DD"
  pickupTime:       string;    // "HH:mm"
  passengerCount:   number;
  luggageCount:     number;
  notes?:           string;
}

/** Confirmation returned after a dispatch request. */
export interface LimousineDispatchResult {
  requestId:           string;
  status:              "received" | "pending-assignment" | "confirmed";
  estimatedCostJPY?:   number;
  confirmationNote:    string;
  submittedAt:         string;  // ISO datetime
}

// ─── Service functions ────────────────────────────────────────────────────────

/**
 * Fetch the current list of empty leg deals.
 * Filters are applied client-side in the mock; the real API accepts them as
 * query parameters.
 *
 * TODO: Replace body with:
 *   const res = await fetch(`/api/air-passage/empty-leg-deals?${new URLSearchParams(filter)}`);
 *   const json = await res.json();
 *   return ok<EmptyLegDealRecord[]>(json.data);
 */
export async function getEmptyLegDeals(
  filter: EmptyLegFilter = {}
): Promise<ServiceResponse<EmptyLegDealRecord[]>> {
  console.log("[AirPassageService] getEmptyLegDeals() called", { filter });

  await mockDelay(400);

  // Map bilingual mock-data shape → API-clean EmptyLegDealRecord
  let records: EmptyLegDealRecord[] = emptyLegDeals.map((d) => ({
    id:                d.id,
    originCode:        d.fromCode,
    originCity:        d.fromEN,
    destinationCode:   d.toCode,
    destinationCity:   d.toEN,
    departureDate:     d.departureDateEN,
    departureTime:     d.departureTime,
    aircraft:          d.aircraftEN,
    aircraftClass:     d.aircraftTypeEN,
    seatsAvailable:    d.seatsAvailable,
    totalSeats:        d.totalSeats,
    pricePerSeatJPY:   d.pricePerSeat,
    flightDurationMin: parseDurationToMinutes(d.flightDuration),
    status:            d.status,
    tags:              d.tagsEN,
  }));

  // Apply optional filters
  if (filter.originCode) {
    records = records.filter((r) => r.originCode === filter.originCode);
  }
  if (filter.destinationCode) {
    records = records.filter((r) => r.destinationCode === filter.destinationCode);
  }
  if (filter.aircraftClass) {
    records = records.filter((r) => r.aircraftClass === filter.aircraftClass);
  }
  if (filter.minSeats !== undefined) {
    records = records.filter((r) => r.seatsAvailable >= (filter.minSeats ?? 1));
  }

  console.log(
    `[AirPassageService] getEmptyLegDeals() → ${records.length} deal(s) returned (mock)`
  );

  return ok<EmptyLegDealRecord[]>(records, { source: "mock", totalCount: records.length });
}

/**
 * Submit a member's interest in a specific empty leg deal.
 *
 * TODO: Replace body with:
 *   const res = await fetch("/api/air-passage/empty-leg-interest", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(request),
 *   });
 *   const json = await res.json();
 *   return ok<EmptyLegInterestResult>(json.data);
 */
export async function submitEmptyLegInterest(
  request: EmptyLegInterestRequest
): Promise<ServiceResponse<EmptyLegInterestResult>> {
  console.log("[AirPassageService] submitEmptyLegInterest() called", request);

  await mockDelay(800);

  // Validate required fields — same guard a real API would enforce
  if (!request.dealId) {
    console.warn("[AirPassageService] submitEmptyLegInterest() → missing dealId");
    return fail<EmptyLegInterestResult>("dealId is required");
  }

  const result: EmptyLegInterestResult = {
    referenceId:  generateMockRef("ELI"),
    status:       "received",
    message:
      "Your interest has been received. A concierge will be in touch within 4 business hours.",
    dealId:       request.dealId,
    submittedAt:  new Date().toISOString(),
  };

  console.log("[AirPassageService] submitEmptyLegInterest() → success (mock)", result);

  return ok<EmptyLegInterestResult>(result);
}

/**
 * Submit a limousine dispatch request.
 *
 * TODO: Replace body with:
 *   const res = await fetch("/api/air-passage/limousine-dispatch", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(request),
 *   });
 *   const json = await res.json();
 *   return ok<LimousineDispatchResult>(json.data);
 */
export async function requestLimousineDispatch(
  request: LimousineDispatchRequest
): Promise<ServiceResponse<LimousineDispatchResult>> {
  console.log("[AirPassageService] requestLimousineDispatch() called", request);

  await mockDelay(900);

  // Validate required fields — same guard a real API would enforce
  const missing: string[] = [];
  if (!request.serviceClass)   missing.push("serviceClass");
  if (!request.pickupAddress)  missing.push("pickupAddress");
  if (!request.pickupDate)     missing.push("pickupDate");
  if (!request.pickupTime)     missing.push("pickupTime");
  if (!request.passengerCount) missing.push("passengerCount");

  if (missing.length > 0) {
    console.warn("[AirPassageService] requestLimousineDispatch() → missing fields:", missing);
    return fail<LimousineDispatchResult>(`Missing required fields: ${missing.join(", ")}`);
  }

  const estimateLookup: Record<LimousineDispatchRequest["serviceClass"], number> = {
    "executive-sedan": 25000,
    "luxury-van":      38000,
    "grand-cabin":     58000,
  };

  const result: LimousineDispatchResult = {
    requestId:         generateMockRef("LMD"),
    status:            "received",
    estimatedCostJPY:  estimateLookup[request.serviceClass],
    confirmationNote:
      "Your dispatch request has been received. A staff member will confirm details and send your itinerary within 2 hours.",
    submittedAt:       new Date().toISOString(),
  };

  console.log("[AirPassageService] requestLimousineDispatch() → success (mock)", result);

  return ok<LimousineDispatchResult>(result);
}

// ─── Internal utilities ───────────────────────────────────────────────────────

/** Parse "1h 55m" → 115, "0h 45m" → 45 */
function parseDurationToMinutes(duration: string): number {
  const match = duration.match(/(\d+)h\s*(\d+)m/);
  if (!match) return 0;
  return parseInt(match[1]) * 60 + parseInt(match[2]);
}

/** Generate a readable mock reference ID, e.g. "ELI-A3F9" */
function generateMockRef(prefix: string): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rand = Array.from({ length: 4 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
  return `${prefix}-${rand}`;
}

// ─── Convenience named export ─────────────────────────────────────────────────
// Components can import the whole service as one object:
//   import { airPassageService } from "./service";
//   airPassageService.getEmptyLegDeals(filter)

export const airPassageService = {
  getEmptyLegDeals,
  submitEmptyLegInterest,
  requestLimousineDispatch,
} as const;
