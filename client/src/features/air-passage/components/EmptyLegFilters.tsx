import { useState } from "react";
import { Filter } from "lucide-react";
import {
  routeFiltersEN,
  routeFiltersJA,
  aircraftTypeFiltersEN,
  aircraftTypeFiltersJA,
} from "../data/mockDeals";
import { ap, apStyles } from "../styles/airPassageTheme";
import { useLanguage } from "@/lib/language-context";
import { T, localize } from "@/components/T";

// ─── Props ────────────────────────────────────────────────────────────────────

export interface EmptyLegFiltersProps {
  activeRouteIndex: number;
  activeTypeIndex: number;
  onRouteChange: (index: number) => void;
  onTypeChange: (index: number) => void;
}

// ─── FilterPill ───────────────────────────────────────────────────────────────

interface FilterPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterPill({ label, active, onClick }: FilterPillProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="text-[11px] tracking-[0.14em] px-4 py-2 transition-all duration-300"
      style={
        active
          ? apStyles.pillActive
          : {
              ...apStyles.pillInactive,
              color: hovered ? ap.textMuted : ap.textSecondary,
              borderColor: hovered ? ap.borderMid : ap.border,
            }
      }
    >
      {label}
    </button>
  );
}

// ─── EmptyLegFilters ──────────────────────────────────────────────────────────

/**
 * Controlled filter bar for the empty leg deals list.
 * Renders two rows of pills: route filter + aircraft type filter.
 * State lives in the parent (AirPassageRoom).
 */
export function EmptyLegFilters({
  activeRouteIndex,
  activeTypeIndex,
  onRouteChange,
  onTypeChange,
}: EmptyLegFiltersProps) {
  const { language } = useLanguage();

  const filterRows = [
    {
      labelId: "air_filter_route",
      filtersEN: routeFiltersEN,
      filtersJA: routeFiltersJA,
      activeIdx: activeRouteIndex,
      setIdx: onRouteChange,
    },
    {
      labelId: "air_filter_aircraft",
      filtersEN: aircraftTypeFiltersEN,
      filtersJA: aircraftTypeFiltersJA,
      activeIdx: activeTypeIndex,
      setIdx: onTypeChange,
    },
  ];

  return (
    <div className="mb-6 space-y-3">
      {filterRows.map(({ labelId, filtersEN, filtersJA, activeIdx, setIdx }) => (
        <div key={labelId} className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5" style={{ color: ap.textSecondary }}>
            <Filter className="w-3 h-3" />
            <span className="text-[10px] tracking-[0.15em] uppercase">
              <T id={labelId as any} />
            </span>
          </div>
          {filtersEN.map((f, i) => (
            <FilterPill
              key={f}
              label={localize({ EN: filtersEN[i], JA: filtersJA[i] }, language)}
              active={activeIdx === i}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
