/**
 * Air Passage — Service Layer
 *
 * Single integration point between Air Passage UI and the backend.
 * All three functions currently return resolved mock promises with
 * simulated network latency.
 *
 * To wire real endpoints, replace only the body of each function below.
 * All interfaces, return types, and component call sites stay untouched.
 *
 * Swap guide:
 *   getEmptyLegDeals()         → GET  /api/air-passage/empty-leg-deals
 *   submitEmptyLegInterest()   → POST /api/air-passage/empty-leg-interest
 *   requestLimousineDispatch() → POST /api/air-passage/limousine-dispatch
 */

import { emptyLegDeals } from "../data/mockDeals";
import { parseDurationToMinutes, generateMockRef } from "../utils/formatters";
import type {
  ServiceResponse,
  EmptyLegFilter,
  EmptyLegDealRecord,
  EmptyLegInterestRequest,
  EmptyLegInterestResult,
  LimousineDispatchRequest,
  LimousineDispatchResult,
} from "../types/airPassage";

// ─── Internal helpers ─────────────────────────────────────────────────────────

const mockDelay = (ms = 600): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

function ok<T>(data: T, meta?: Record<string, unknown>): ServiceResponse<T> {
  return { ok: true, data, error: null, meta };
}

function fail<T>(error: string): ServiceResponse<T> {
  return { ok: false, data: null, error };
}

// ─── getEmptyLegDeals ─────────────────────────────────────────────────────────

/**
 * Fetch the current list of empty leg deals, with optional filtering.
 * Mock: filters applied client-side, returns from mockDeals.ts.
 *
 * TODO: Replace body with:
 *   const qs = new URLSearchParams(filter as Record<string, string>);
 *   const res = await fetch(`/api/air-passage/empty-leg-deals?${qs}`);
 *   const json = await res.json();
 *   return ok<EmptyLegDealRecord[]>(json.data);
 */
export async function getEmptyLegDeals(
  filter: EmptyLegFilter = {}
): Promise<ServiceResponse<EmptyLegDealRecord[]>> {
  console.log("[AirPassageService] getEmptyLegDeals()", { filter });

  await mockDelay(400);

  // Map bilingual display shape → API-clean record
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

  if (filter.originCode)      records = records.filter((r) => r.originCode === filter.originCode);
  if (filter.destinationCode) records = records.filter((r) => r.destinationCode === filter.destinationCode);
  if (filter.aircraftClass)   records = records.filter((r) => r.aircraftClass === filter.aircraftClass);
  if (filter.minSeats != null) records = records.filter((r) => r.seatsAvailable >= filter.minSeats!);

  console.log(`[AirPassageService] getEmptyLegDeals() → ${records.length} deal(s) (mock)`);

  return ok<EmptyLegDealRecord[]>(records, { source: "mock", totalCount: records.length });
}

// ─── submitEmptyLegInterest ───────────────────────────────────────────────────

/**
 * Submit a member's interest in a specific empty leg deal.
 * Mock: validates required fields and returns a generated reference ID.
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
  console.log("[AirPassageService] submitEmptyLegInterest()", request);

  await mockDelay(800);

  if (!request.dealId) {
    console.warn("[AirPassageService] submitEmptyLegInterest() — missing dealId");
    return fail<EmptyLegInterestResult>("dealId is required");
  }

  const result: EmptyLegInterestResult = {
    referenceId: generateMockRef("ELI"),
    status:      "received",
    message:     "Your interest has been received. A concierge will be in touch within 4 business hours.",
    dealId:      request.dealId,
    submittedAt: new Date().toISOString(),
  };

  console.log("[AirPassageService] submitEmptyLegInterest() → success (mock)", result);

  return ok<EmptyLegInterestResult>(result);
}

// ─── requestLimousineDispatch ─────────────────────────────────────────────────

/**
 * Submit a limousine dispatch request.
 * Mock: validates required fields and returns a generated request ID.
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
  console.log("[AirPassageService] requestLimousineDispatch()", request);

  await mockDelay(900);

  const missing: string[] = [];
  if (!request.serviceClass)   missing.push("serviceClass");
  if (!request.pickupAddress)  missing.push("pickupAddress");
  if (!request.pickupDate)     missing.push("pickupDate");
  if (!request.pickupTime)     missing.push("pickupTime");
  if (!request.passengerCount) missing.push("passengerCount");

  if (missing.length > 0) {
    console.warn("[AirPassageService] requestLimousineDispatch() — missing fields:", missing);
    return fail<LimousineDispatchResult>(`Missing required fields: ${missing.join(", ")}`);
  }

  const estimateLookup: Record<LimousineDispatchRequest["serviceClass"], number> = {
    "executive-sedan": 25000,
    "luxury-van":      38000,
    "grand-cabin":     58000,
  };

  const result: LimousineDispatchResult = {
    requestId:        generateMockRef("LMD"),
    status:           "received",
    estimatedCostJPY: estimateLookup[request.serviceClass],
    confirmationNote: "Your dispatch request has been received. A staff member will confirm details and send your itinerary within 2 hours.",
    submittedAt:      new Date().toISOString(),
  };

  console.log("[AirPassageService] requestLimousineDispatch() → success (mock)", result);

  return ok<LimousineDispatchResult>(result);
}

// ─── Named object export ──────────────────────────────────────────────────────
// Prefer importing this object over individual functions for cleaner call sites.
// import { airPassageService } from "../services/airPassageService";

export const airPassageService = {
  getEmptyLegDeals,
  submitEmptyLegInterest,
  requestLimousineDispatch,
} as const;
