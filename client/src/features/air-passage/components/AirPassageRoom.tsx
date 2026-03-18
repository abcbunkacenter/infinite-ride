import { useEffect, useMemo, useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { EmptyLegFilters } from "./EmptyLegFilters";
import { EmptyLegCard } from "./EmptyLegCard";
import { LimousineDispatchPanel } from "./LimousineDispatchPanel";
import {
  getEmptyLegDeals,
  requestLimousineDispatch,
  submitEmptyLegInterest,
} from "../services/airPassageService";
import type {
  EmptyLegDeal,
  EmptyLegFiltersState,
  LimousineDispatchRequest,
} from "../types/airPassage";
import { airPassageTheme } from "../styles/airPassageTheme";

export default function AirPassageRoom() {
  const { colors, radius, shadow } = airPassageTheme;

  const [deals, setDeals] = useState<EmptyLegDeal[]>([]);

  const [filters, setFilters] = useState<EmptyLegFiltersState>({
    origin: "",
    destination: "",
    aircraftClass: "",
    date: "",
  });

  useEffect(() => {
    getEmptyLegDeals().then(setDeals);
  }, []);

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const originMatch =
        !filters.origin ||
        deal.origin.toLowerCase().includes(filters.origin.toLowerCase());

      const destinationMatch =
        !filters.destination ||
        deal.destination.toLowerCase().includes(filters.destination.toLowerCase());

      const aircraftMatch =
        !filters.aircraftClass || deal.aircraftClass === filters.aircraftClass;

      const dateMatch =
        !filters.date || deal.departureWindowStart.startsWith(filters.date);

      return originMatch && destinationMatch && aircraftMatch && dateMatch;
    });
  }, [deals, filters]);

  async function handleReserve(dealId: string) {
    await submitEmptyLegInterest(dealId);
    alert("Member interest recorded for beta concierge review.");
  }

  async function handleDispatch(payload: LimousineDispatchRequest) {
    await requestLimousineDispatch(payload);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, rgba(168,138,74,0.08), transparent 24%), #111111",
        padding: "96px 20px 60px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Page header */}
        <SectionHeader
          eyebrow="Infinite Ride"
          title="Air Passage"
          subtitle="Early beta access for member-only air opportunities, including empty leg deals and shrine-schedule-aligned limousine dispatch across Japan."
        />

        {/* ── Empty Leg Deals ── */}
        <div
          style={{
            background: colors.panel,
            border: `1px solid ${colors.border}`,
            borderRadius: 24,
            padding: 20,
            marginBottom: 28,
            boxShadow: shadow.deep,
          }}
        >
          <SectionHeader
            eyebrow="Member Flight Desk"
            title="Empty Leg Deals"
            subtitle="Private repositioning sectors surfaced as discounted member opportunities. Availability remains dynamic and subject to operator confirmation."
          />

          <EmptyLegFilters filters={filters} onChange={setFilters} />

          {filteredDeals.length === 0 ? (
            <div
              style={{
                padding: "40px 20px",
                textAlign: "center",
                color: colors.textSecondary,
                fontSize: 14,
              }}
            >
              {deals.length === 0
                ? "Loading available deals…"
                : "No deals match your current filters."}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 16,
              }}
            >
              {filteredDeals.map((deal) => (
                <EmptyLegCard key={deal.id} deal={deal} onBook={handleReserve} />
              ))}
            </div>
          )}
        </div>

        {/* ── Airport Limousine Dispatch ── */}
        <div
          style={{
            background: colors.panel,
            border: `1px solid ${colors.border}`,
            borderRadius: 24,
            padding: 20,
            boxShadow: shadow.deep,
          }}
        >
          <SectionHeader
            eyebrow="Ground Movement"
            title="Airport Limousine Dispatch"
            subtitle="Private pickup and drop-off handling inside Japan. Built for members whose airport movement must align with shrine itinerary and controlled timing."
          />

          <LimousineDispatchPanel onSubmit={handleDispatch} />
        </div>
      </div>
    </div>
  );
}
