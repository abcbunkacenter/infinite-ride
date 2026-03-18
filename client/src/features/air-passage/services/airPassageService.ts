import { mockEmptyLegDeals } from "../data/mockDeals";
import { EmptyLegDeal, LimousineDispatchRequest } from "../types/airPassage";

export async function getEmptyLegDeals(): Promise<EmptyLegDeal[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockEmptyLegDeals), 250);
  });
}

export async function submitEmptyLegInterest(dealId: string): Promise<{ ok: boolean }> {
  console.log("[Air Passage] Empty leg interest submitted:", { dealId });
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true }), 300);
  });
}

export async function requestLimousineDispatch(
  payload: LimousineDispatchRequest
): Promise<{ ok: boolean }> {
  console.log("[Air Passage] Limousine dispatch requested:", payload);
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true }), 300);
  });
}

export const airPassageService = {
  getEmptyLegDeals,
  submitEmptyLegInterest,
  requestLimousineDispatch,
} as const;
