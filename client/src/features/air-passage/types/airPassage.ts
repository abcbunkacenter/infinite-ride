/**
 * Air Passage — Domain Types
 *
 * All TypeScript interfaces for the Air Passage feature live here.
 * Split into two layers:
 *   1. Display types  — bilingual shapes used by UI components and mock data
 *   2. Service types  — API-facing shapes used by the service layer
 *
 * When the backend is ready, display types stay as-is; service types
 * become the contract between frontend and real API responses.
 */

// ─────────────────────────────────────────────────────────────────────────────
// 1. Display types (bilingual, UI-layer)
// ─────────────────────────────────────────────────────────────────────────────

/** A single empty leg flight deal as stored in mock data (bilingual). */
export interface EmptyLegDeal {
  id: string;
  fromEN: string;
  fromJA: string;
  fromCode: string;      // IATA
  toEN: string;
  toJA: string;
  toCode: string;        // IATA
  departureDateEN: string;
  departureDateJA: string;
  departureTime: string; // "HH:mm"
  aircraftEN: string;
  aircraftJA: string;
  aircraftTypeEN: string;
  aircraftTypeJA: string;
  seatsAvailable: number;
  totalSeats: number;
  pricePerSeat: number;  // JPY
  flightDuration: string; // "1h 55m"
  status: "available" | "limited" | "filling";
  tagsEN: string[];
  tagsJA: string[];
}

/** A limousine service class (bilingual). */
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

/** An airport entry used in the dispatch form selector. */
export interface Airport {
  code: string;    // IATA
  nameEN: string;
  nameJA: string;
}

/**
 * Legacy dispatch vehicle type — retained for possible future vehicle
 * selector UI. Not currently rendered.
 */
export interface DispatchVehicle {
  id: string;
  name: string;
  nameJa: string;
  type: "sedan" | "suv" | "van" | "limousine";
  capacity: number;
  featuresEN: string[];
  featuresJA: string[];
  etaMinutes: number;
  priceBase: number;
  pricePerKm: number;
  available: boolean;
}

/**
 * Legacy dispatch booking type — retained for future form data shape.
 * Not currently submitted to any endpoint.
 */
export interface DispatchBooking {
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  destinationAirport: string;
  vehicleId: string;
  passengerCount: number;
  luggage: string;
  notes: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Service types (API-facing, single-language)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generic envelope wrapping every service function response.
 * Real API implementation should unwrap from { data, error, meta }.
 */
export interface ServiceResponse<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
  meta?: Record<string, unknown>;
}

// ── getEmptyLegDeals ──────────────────────────────────────────────────────────

/** Optional query params for filtering the empty leg deal list. */
export interface EmptyLegFilter {
  originCode?:      string;   // IATA, e.g. "HND"
  destinationCode?: string;   // IATA, e.g. "ASJ"
  aircraftClass?:   string;   // e.g. "Light Jet"
  dateFrom?:        string;   // "YYYY-MM-DD"
  dateTo?:          string;   // "YYYY-MM-DD"
  minSeats?:        number;
}

/** A single deal record as returned by the real API (single-language). */
export interface EmptyLegDealRecord {
  id:               string;
  originCode:       string;
  originCity:       string;
  destinationCode:  string;
  destinationCity:  string;
  departureDate:    string;  // ISO date
  departureTime:    string;  // "HH:mm"
  aircraft:         string;
  aircraftClass:    string;
  seatsAvailable:   number;
  totalSeats:       number;
  pricePerSeatJPY:  number;
  flightDurationMin: number;
  status:           "available" | "limited" | "filling";
  tags:             string[];
}

// ── submitEmptyLegInterest ────────────────────────────────────────────────────

/** Payload for expressing member interest in a deal. */
export interface EmptyLegInterestRequest {
  dealId:            string;
  memberNote?:       string;
  preferredContact?: "email" | "phone" | "in-app";
  seatCount?:        number;
}

/** Confirmation returned after submitting interest. */
export interface EmptyLegInterestResult {
  referenceId: string;
  status:      "received" | "pending-review" | "waitlisted";
  message:     string;
  dealId:      string;
  submittedAt: string;  // ISO datetime
}

// ── requestLimousineDispatch ──────────────────────────────────────────────────

/** Payload for requesting a limousine dispatch. */
export interface LimousineDispatchRequest {
  serviceClass:   "executive-sedan" | "luxury-van" | "grand-cabin";
  pickupAddress:  string;
  dropoffAddress: string;
  airportCode?:   string;  // IATA if drop-off is an airport
  pickupDate:     string;  // "YYYY-MM-DD"
  pickupTime:     string;  // "HH:mm"
  passengerCount: number;
  luggageCount:   number;
  notes?:         string;
}

/** Confirmation returned after a dispatch request. */
export interface LimousineDispatchResult {
  requestId:          string;
  status:             "received" | "pending-assignment" | "confirmed";
  estimatedCostJPY?:  number;
  confirmationNote:   string;
  submittedAt:        string;  // ISO datetime
}
