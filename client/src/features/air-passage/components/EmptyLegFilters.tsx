import React from "react";
import { EmptyLegFiltersState } from "../types/airPassage";
import { airPassageTheme } from "../styles/airPassageTheme";

type Props = {
  filters: EmptyLegFiltersState;
  onChange: (next: EmptyLegFiltersState) => void;
};

const inputStyle: React.CSSProperties = {
  background: airPassageTheme.colors.panelAlt,
  color: airPassageTheme.colors.textPrimary,
  border: `1px solid ${airPassageTheme.colors.border}`,
  borderRadius: airPassageTheme.radius.input,
  padding: "12px 14px",
  width: "100%",
  outline: "none",
};

export function EmptyLegFilters({ filters, onChange }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: 12,
        marginBottom: 24,
      }}
    >
      <input
        style={inputStyle}
        placeholder="Origin"
        value={filters.origin}
        onChange={(e) => onChange({ ...filters, origin: e.target.value })}
      />
      <input
        style={inputStyle}
        placeholder="Destination"
        value={filters.destination}
        onChange={(e) => onChange({ ...filters, destination: e.target.value })}
      />
      <select
        style={inputStyle}
        value={filters.aircraftClass}
        onChange={(e) => onChange({ ...filters, aircraftClass: e.target.value })}
      >
        <option value="">All Aircraft</option>
        <option value="Light Jet">Light Jet</option>
        <option value="Midsize Jet">Midsize Jet</option>
        <option value="Super Midsize">Super Midsize</option>
        <option value="Heavy Jet">Heavy Jet</option>
      </select>
      <input
        style={inputStyle}
        type="date"
        value={filters.date}
        onChange={(e) => onChange({ ...filters, date: e.target.value })}
      />
    </div>
  );
}
