import type { CSSProperties } from "react";
import { airPassageTheme } from "../styles/airPassageTheme";
import type { EmptyLegFiltersState } from "../types/airPassage";

type Props = {
  filters: EmptyLegFiltersState;
  onChange: (next: EmptyLegFiltersState) => void;
};

const AIRCRAFT_CLASSES = ["Light Jet", "Midsize Jet", "Super Midsize", "Heavy Jet"];

export function EmptyLegFilters({ filters, onChange }: Props) {
  const { colors, radius } = airPassageTheme;

  const inputStyle: CSSProperties = {
    background: colors.panelAlt,
    color: colors.textPrimary,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.input,
    padding: "10px 12px",
    outline: "none",
    width: "100%",
    fontSize: 14,
  };

  function patch(partial: Partial<EmptyLegFiltersState>) {
    onChange({ ...filters, ...partial });
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 10,
        marginBottom: 20,
      }}
    >
      <input
        style={inputStyle}
        placeholder="Origin"
        value={filters.origin}
        onChange={(e) => patch({ origin: e.target.value })}
      />

      <input
        style={inputStyle}
        placeholder="Destination"
        value={filters.destination}
        onChange={(e) => patch({ destination: e.target.value })}
      />

      <select
        style={{ ...inputStyle, appearance: "none" }}
        value={filters.aircraftClass}
        onChange={(e) => patch({ aircraftClass: e.target.value })}
      >
        <option value="">All Aircraft Classes</option>
        {AIRCRAFT_CLASSES.map((c) => (
          <option key={c} value={c} style={{ background: colors.panel }}>
            {c}
          </option>
        ))}
      </select>

      <input
        style={inputStyle}
        type="date"
        value={filters.date}
        onChange={(e) => patch({ date: e.target.value })}
      />
    </div>
  );
}
