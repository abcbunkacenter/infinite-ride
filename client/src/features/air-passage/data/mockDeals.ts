/**
 * Air Passage — Mock Data
 *
 * Static fixture data matching the EmptyLegDeal interface exactly.
 * Replace by having the service layer call a real endpoint — nothing
 * here changes when the backend is wired up.
 */

import type { EmptyLegDeal, Airport } from "../types/airPassage";

// ─── Empty Leg Deals ──────────────────────────────────────────────────────────

export const mockEmptyLegDeals: EmptyLegDeal[] = [
  {
    id: "deal-001",
    origin: "Tokyo",
    destination: "Hong Kong",
    operator: "Kurokawa Air Charter",
    aircraftType: "Citation XLS+",
    aircraftClass: "Midsize Jet",
    seats: 7,
    departureWindowStart: "2026-03-22T08:00:00+09:00",
    departureWindowEnd:   "2026-03-22T11:00:00+09:00",
    fuelStop: undefined,
    memberPriceUsd: 19800,
    retailReferenceUsd: 34200,
    baggageNote: "Medium baggage capacity, suitable for 4 passengers with cabin luggage.",
    beta: true,
    membersOnly: true,
  },
  {
    id: "deal-002",
    origin: "Tokyo",
    destination: "Phnom Penh",
    operator: "Aoyama Executive Wings",
    aircraftType: "Hawker 800XP",
    aircraftClass: "Midsize Jet",
    seats: 8,
    departureWindowStart: "2026-03-24T09:30:00+09:00",
    departureWindowEnd:   "2026-03-24T13:30:00+09:00",
    fuelStop: "Hong Kong",
    memberPriceUsd: 28750,
    retailReferenceUsd: 49800,
    baggageNote: "Best for 4 passengers with moderate checked baggage. One technical stop included.",
    beta: true,
    membersOnly: true,
  },
  {
    id: "deal-003",
    origin: "Osaka",
    destination: "Seoul",
    operator: "Shinwa Private Air",
    aircraftType: "Phenom 300",
    aircraftClass: "Light Jet",
    seats: 6,
    departureWindowStart: "2026-03-23T14:00:00+09:00",
    departureWindowEnd:   "2026-03-23T17:00:00+09:00",
    fuelStop: undefined,
    memberPriceUsd: 11400,
    retailReferenceUsd: 21600,
    baggageNote: "Compact cabin, best for short-haul members traveling light.",
    beta: true,
    membersOnly: true,
  },
  {
    id: "deal-004",
    origin: "Hong Kong",
    destination: "Singapore",
    operator: "Kintsugi Jet Alliance",
    aircraftType: "Challenger 350",
    aircraftClass: "Super Midsize",
    seats: 9,
    departureWindowStart: "2026-03-25T10:00:00+08:00",
    departureWindowEnd:   "2026-03-25T15:00:00+08:00",
    fuelStop: undefined,
    memberPriceUsd: 26400,
    retailReferenceUsd: 46900,
    baggageNote: "Strong baggage profile and comfortable cabin for longer regional sectors.",
    beta: true,
    membersOnly: true,
  },
  {
    id: "deal-005",
    origin: "Bangkok",
    destination: "Tokyo",
    operator: "Obsidian Sky Access",
    aircraftType: "Gulfstream G450",
    aircraftClass: "Heavy Jet",
    seats: 12,
    departureWindowStart: "2026-03-27T07:00:00+07:00",
    departureWindowEnd:   "2026-03-27T12:00:00+07:00",
    fuelStop: undefined,
    memberPriceUsd: 54800,
    retailReferenceUsd: 89500,
    baggageNote: "Premium long-range cabin with generous luggage allowance.",
    beta: true,
    membersOnly: true,
  },
];

// ─── Airports ─────────────────────────────────────────────────────────────────

export const airports: Airport[] = [
  { code: "HND", nameEN: "Haneda Airport (Tokyo Intl.)",         nameJA: "羽田空港（東京国際）" },
  { code: "NRT", nameEN: "Narita International Airport",         nameJA: "成田国際空港" },
  { code: "ITM", nameEN: "Osaka (Itami) Airport",                nameJA: "大阪（伊丹）空港" },
  { code: "KIX", nameEN: "Kansai International Airport",         nameJA: "関西国際空港" },
  { code: "NGO", nameEN: "Chubu Centrair International Airport", nameJA: "中部国際空港（セントレア）" },
  { code: "FUK", nameEN: "Fukuoka Airport",                      nameJA: "福岡空港" },
  { code: "CTS", nameEN: "New Chitose Airport (Sapporo)",        nameJA: "新千歳空港（札幌）" },
  { code: "OKA", nameEN: "Naha Airport",                        nameJA: "那覇空港" },
  { code: "ASJ", nameEN: "Amami Airport",                       nameJA: "奄美空港" },
  { code: "KOJ", nameEN: "Kagoshima Airport",                   nameJA: "鹿児島空港" },
];
