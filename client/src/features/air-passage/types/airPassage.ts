/**
 * Air Passage — Domain Types
 *
 * Single source of truth for all TypeScript interfaces in the Air Passage feature.
 * UI types at top, service/API types below.
 */

// ─────────────────────────────────────────────────────────────────────────────
// UI / Display types
// ─────────────────────────────────────────────────────────────────────────────

/** A single empty leg flight deal. Fields are single-language (EN). */
export interface EmptyLegDeal {
  id: string;
  origin: string;
  destination: string;
  operator: string;
  aircraftType: string;
  aircraftClass: string;                     // "Light Jet" | "Midsize Jet" | "Super Midsize" | "Heavy Jet"
  seats: number;
  departureWindowStart: string;              // ISO datetime with tz, e.g. "2026-03-22T08:00:00+09:00"
  departureWindowEnd: string;
  fuelStop?: string;                         // undefined = nonstop
  memberPriceUsd: number;
  retailReferenceUsd: number;
  baggageNote: string;
  beta: boolean;
  membersOnly: boolean;
}

/** Active filter state for the empty leg list — lives in AirPassageRoom. */
export interface EmptyLegFiltersState {
  origin: string;
  destination: string;
  aircraftClass: string;
  date: string;  // "YYYY-MM-DD" prefix match against departureWindowStart
}

/** The three limousine service tiers. */
export type LimousineClass = "Executive Sedan" | "Luxury Van" | "Grand Cabin";

/** Payload for a limousine dispatch request. */
export interface LimousineDispatchRequest {
  pickupAddress: string;
  dropoffAddress: string;
  airport: string;
  passengerCount: number;
  luggageCount: number;
  serviceClass: LimousineClass;
  scheduleReference: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Service envelope
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generic envelope used internally by the service layer.
 * External callers receive unwrapped values (EmptyLegDeal[], void, etc.).
 */
export interface ServiceResponse<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
  meta?: Record<string, unknown>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Retained types (dispatch/vehicle detail, kept for future UI)
// ─────────────────────────────────────────────────────────────────────────────

export interface ServiceClass {
  id: "executive-sedan" | "luxury-van" | "grand-cabin";
  nameEN: string;
  nameJA: string;
  subtitleEN: string;
  subtitleJA: string;
  maxPax: number;
  maxLuggage: number;
  estimateFromJPY: number;
  estimateNoteEN: string;
  estimateNoteJA: string;
  featuresEN: string[];
  featuresJA: string[];
  vehicleExamplesEN: string;
  vehicleExamplesJA: string;
}

export interface Airport {
  code: string;
  nameEN: string;
  nameJA: string;
}
