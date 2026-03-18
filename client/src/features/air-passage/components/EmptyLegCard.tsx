import type { EmptyLegDeal } from "../types/airPassage";
import { airPassageTheme } from "../styles/airPassageTheme";
import { formatDateRange, formatSavings, formatUsd } from "../utils/formatters";

type Props = {
  deal: EmptyLegDeal;
  onBook: (dealId: string) => void;
};

export function EmptyLegCard({ deal, onBook }: Props) {
  const { colors, radius, shadow } = airPassageTheme;

  return (
    <div
      style={{
        background: `linear-gradient(180deg, ${colors.panelAlt} 0%, ${colors.panel} 100%)`,
        border: `1px solid ${colors.border}`,
        borderRadius: radius.card,
        padding: 20,
        boxShadow: shadow.soft,
      }}
    >
      {/* Badge row + savings */}
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {deal.beta && <Badge label="BETA" />}
          {deal.membersOnly && <Badge label="MEMBERS ONLY" />}
          <Badge label={deal.aircraftClass} />
        </div>
        <div style={{ color: colors.accent, fontWeight: 600 }}>
          Save {formatSavings(deal.memberPriceUsd, deal.retailReferenceUsd)}
        </div>
      </div>

      {/* Route */}
      <div
        style={{
          marginTop: 16,
          color: colors.textPrimary,
          fontSize: "1.35rem",
          fontWeight: 600,
        }}
      >
        {deal.origin} → {deal.destination}
      </div>

      {/* Operator / aircraft / seats */}
      <div
        style={{
          color: colors.textSecondary,
          marginTop: 8,
          lineHeight: 1.6,
        }}
      >
        {deal.operator} · {deal.aircraftType} · {deal.seats} seats
      </div>

      {/* Info grid */}
      <div
        style={{
          marginTop: 16,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        <Info label="Departure Window" value={formatDateRange(deal.departureWindowStart, deal.departureWindowEnd)} />
        <Info label="Fuel Stop" value={deal.fuelStop ?? "Nonstop"} />
        <Info label="Member Price" value={formatUsd(deal.memberPriceUsd)} />
        <Info label="Retail Reference" value={formatUsd(deal.retailReferenceUsd)} />
      </div>

      {/* Baggage note */}
      <div
        style={{
          marginTop: 16,
          color: colors.textSecondary,
          lineHeight: 1.6,
          fontSize: 14,
        }}
      >
        {deal.baggageNote}
      </div>

      {/* CTA */}
      <button
        onClick={() => onBook(deal.id)}
        style={{
          marginTop: 18,
          background: colors.accent,
          color: "#161616",
          border: "none",
          borderRadius: radius.pill,
          padding: "12px 18px",
          fontWeight: 700,
          cursor: "pointer",
          fontSize: 14,
        }}
      >
        Reserve Member Interest
      </button>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  const { colors, radius } = airPassageTheme;
  return (
    <span
      style={{
        background: colors.badge,
        border: `1px solid ${colors.border}`,
        color: colors.textSecondary,
        borderRadius: radius.pill,
        padding: "6px 10px",
        fontSize: 12,
        letterSpacing: "0.06em",
      }}
    >
      {label}
    </span>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  const { colors } = airPassageTheme;
  return (
    <div>
      <div
        style={{
          color: colors.textSecondary,
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div style={{ color: colors.textPrimary, lineHeight: 1.4 }}>{value}</div>
    </div>
  );
}
