/**
 * Air Passage — Service Layer
 *
 * Single integration point between Air Passage UI and the backend.
 * All three functions currently return resolved mock promises.
 *
 * Swap guide (replace each function body only):
 *   getEmptyLegDeals()         → GET  /api/air-passage/empty-leg-deals
 *   submitEmptyLegInterest()   → POST /api/air-passage/empty-leg-interest
 *   requestLimousineDispatch() → POST /api/air-passage/limousine-dispatch
 */

import { mockEmptyLegDeals } from "../data/mockDeals";
import { generateMockRef } from "../utils/formatters";
import type { EmptyLegDeal, LimousineDispatchRequest } from "../types/airPassage";

// ─── Internal helpers ─────────────────────────────────────────────────────────

const mockDelay = (ms = 600): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ─── getEmptyLegDeals ─────────────────────────────────────────────────────────

/**
 * Return the current list of empty leg deals.
 * Filtering is handled client-side via useMemo in AirPassageRoom.
 *
 * TODO: Replace body with:
 *   const res = await fetch("/api/air-passage/empty-leg-deals");
 *   return res.json();
 */
export async function getEmptyLegDeals(): Promise<EmptyLegDeal[]> {
  console.log("[AirPassageService] getEmptyLegDeals()");
  await mockDelay(400);
  console.log(`[AirPassageService] getEmptyLegDeals() → ${mockEmptyLegDeals.length} deal(s) (mock)`);
  return mockEmptyLegDeals;
}

// ─── submitEmptyLegInterest ───────────────────────────────────────────────────

/**
 * Record a member's interest in a specific deal for concierge review.
 *
 * TODO: Replace body with:
 *   await fetch("/api/air-passage/empty-leg-interest", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify({ dealId }),
 *   });
 */
export async function submitEmptyLegInterest(dealId: string): Promise<void> {
  console.log("[AirPassageService] submitEmptyLegInterest()", { dealId });
  await mockDelay(800);
  const ref = generateMockRef("ELI");
  console.log(`[AirPassageService] submitEmptyLegInterest() → received (mock) ref=${ref}`);
}

// ─── requestLimousineDispatch ─────────────────────────────────────────────────

/**
 * Submit a limousine dispatch request.
 *
 * TODO: Replace body with:
 *   await fetch("/api/air-passage/limousine-dispatch", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(payload),
 *   });
 */
export async function requestLimousineDispatch(
  payload: LimousineDispatchRequest
): Promise<void> {
  console.log("[AirPassageService] requestLimousineDispatch()", payload);
  await mockDelay(900);
  const ref = generateMockRef("LMD");
  console.log(`[AirPassageService] requestLimousineDispatch() → received (mock) ref=${ref}`);
}

// ─── Named object export ──────────────────────────────────────────────────────

export const airPassageService = {
  getEmptyLegDeals,
  submitEmptyLegInterest,
  requestLimousineDispatch,
} as const;
