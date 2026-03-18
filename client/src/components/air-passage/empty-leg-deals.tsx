import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  Clock,
  Users,
  Filter,
  Plane,
  CalendarDays,
} from "lucide-react";
import {
  emptyLegDeals,
  aircraftTypeFiltersEN,
  aircraftTypeFiltersJA,
  routeFiltersEN,
  routeFiltersJA,
  type EmptyLegDeal,
} from "./mock-data";
import { useLanguage } from "@/lib/language-context";
import { T, useT, L, localize } from "@/components/T";

function EmptyLegCard({ deal }: { deal: EmptyLegDeal }) {
  const statusConfig = {
    available: { key: "air_status_available" as const, color: "text-emerald-400 border-emerald-400/30 bg-emerald-400/8" },
    limited: { key: "air_status_limited" as const, color: "text-amber-400 border-amber-400/30 bg-amber-400/8" },
    filling: { key: "air_status_filling" as const, color: "text-rose-400 border-rose-400/30 bg-rose-400/8" },
  };

  const status = statusConfig[deal.status];

  const handleInquire = () => {
    console.log("[Air Passage — Empty Leg] Inquiry initiated:", {
      dealId: deal.id,
      route: `${deal.fromCode} → ${deal.toCode}`,
      date: deal.departureDateEN,
      aircraft: deal.aircraftEN,
      pricePerSeat: deal.pricePerSeat,
    });
  };

  return (
    <div className="group border border-white/8 bg-[#1C1C1C] hover:border-[#C8A951]/30 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-light text-[#F0EDE8] tracking-widest" style={{ fontFamily: "Playfair Display, serif" }}>
                {deal.fromCode}
              </div>
              <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mt-0.5">
                <L en={deal.fromEN} ja={deal.fromJA} />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 px-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-[#C8A951]/40" />
                <Plane className="w-3.5 h-3.5 text-[#C8A951]/60 rotate-90 -translate-y-px" />
                <div className="w-8 h-px bg-[#C8A951]/40" />
              </div>
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em]">{deal.flightDuration}</span>
            </div>

            <div className="text-center">
              <div className="text-2xl font-light text-[#F0EDE8] tracking-widest" style={{ fontFamily: "Playfair Display, serif" }}>
                {deal.toCode}
              </div>
              <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mt-0.5">
                <L en={deal.toEN} ja={deal.toJA} />
              </div>
            </div>
          </div>

          <div className={`text-[11px] tracking-[0.1em] border px-2.5 py-1 ${status.color}`}>
            <T id={status.key} />
          </div>
        </div>

        <Separator className="bg-white/6" />

        <div className="grid grid-cols-3 gap-4 py-4">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase"><T id="air_departure" /></span>
            </div>
            <div className="text-sm text-[#D4C9BB] font-light"><L en={deal.departureDateEN} ja={deal.departureDateJA} /></div>
            <div className="text-base text-[#F0EDE8] font-light tracking-wider">{deal.departureTime}</div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Plane className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase"><T id="air_aircraft_label" /></span>
            </div>
            <div className="text-sm text-[#D4C9BB] font-light leading-snug"><L en={deal.aircraftEN} ja={deal.aircraftJA} /></div>
            <div className="text-[11px] text-[#8A8278] mt-0.5"><L en={deal.aircraftTypeEN} ja={deal.aircraftTypeJA} /></div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Users className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase"><T id="air_seats_label" /></span>
            </div>
            <div className="text-xl font-light text-[#F0EDE8]">
              {deal.seatsAvailable}
              <span className="text-sm text-[#8A8278] ml-1">/ {deal.totalSeats}</span>
            </div>
          </div>
        </div>

        {deal.tagsEN.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {deal.tagsEN.map((tagEN, i) => (
              <span
                key={tagEN}
                className="text-[10px] tracking-[0.1em] text-[#C8A951]/70 border border-[#C8A951]/20 px-2 py-0.5"
              >
                <L en={tagEN} ja={deal.tagsJA[i]} />
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="px-6 pb-6 flex items-center justify-between">
        <div>
          <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mb-0.5"><T id="air_per_seat" /></div>
          <div className="text-2xl font-light text-[#C8A951] tracking-wide" style={{ fontFamily: "Playfair Display, serif" }}>
            ¥{deal.pricePerSeat.toLocaleString()}
          </div>
        </div>

        <button
          onClick={handleInquire}
          className="group/btn flex items-center gap-2.5 border border-[#C8A951]/40 text-[#C8A951] px-5 py-2.5 text-[12px] tracking-[0.18em] uppercase hover:bg-[#C8A951]/10 hover:border-[#C8A951]/70 transition-all duration-300"
        >
          <T id="air_inquire_btn" />
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-[11px] tracking-[0.14em] px-4 py-2 border transition-all duration-300 ${
        active
          ? "border-[#C8A951]/60 text-[#C8A951] bg-[#C8A951]/8"
          : "border-white/10 text-[#8A8278] hover:border-white/25 hover:text-[#D4C9BB]"
      }`}
    >
      {label}
    </button>
  );
}

export function EmptyLegDeals() {
  const { language } = useLanguage();

  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [activeTypeIndex, setActiveTypeIndex] = useState(0);

  const filtered = emptyLegDeals.filter((d) => {
    const routeEN = routeFiltersEN[activeRouteIndex];
    const typeEN = aircraftTypeFiltersEN[activeTypeIndex];

    const routeMatch =
      routeEN === "All" ||
      (routeEN === "To Amami-Ōshima" && d.toCode === "ASJ") ||
      (routeEN === "From Tokyo" && d.fromCode === "HND") ||
      (routeEN === "From Osaka" && d.fromCode === "ITM") ||
      (routeEN === "From Fukuoka" && d.fromCode === "FUK");

    const typeMatch =
      typeEN === "All" || d.aircraftTypeEN === typeEN;

    return routeMatch && typeMatch;
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-px bg-[#C8A951]/50" />
          <span className="text-[10px] text-[#C8A951]/70 tracking-[0.25em] uppercase"><T id="air_section_empty_leg" /></span>
        </div>
        <h2
          className="text-2xl font-light text-[#F0EDE8] tracking-wide mb-2"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          <L en="Empty Leg" ja="空席便" />
        </h2>
        <p className="text-sm text-[#8A8278] font-light leading-relaxed max-w-xl">
          <T id="air_empty_leg_desc" />
        </p>
      </div>

      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-[#8A8278]">
            <Filter className="w-3 h-3" />
            <span className="text-[10px] tracking-[0.15em] uppercase"><T id="air_filter_route" /></span>
          </div>
          {routeFiltersEN.map((f, i) => (
            <FilterPill
              key={f}
              label={localize({ EN: routeFiltersEN[i], JA: routeFiltersJA[i] }, language)}
              active={activeRouteIndex === i}
              onClick={() => setActiveRouteIndex(i)}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-[#8A8278]">
            <Filter className="w-3 h-3" />
            <span className="text-[10px] tracking-[0.15em] uppercase"><T id="air_filter_aircraft" /></span>
          </div>
          {aircraftTypeFiltersEN.map((f, i) => (
            <FilterPill
              key={f}
              label={localize({ EN: aircraftTypeFiltersEN[i], JA: aircraftTypeFiltersJA[i] }, language)}
              active={activeTypeIndex === i}
              onClick={() => setActiveTypeIndex(i)}
            />
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((deal) => (
            <EmptyLegCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <div className="border border-white/6 py-16 text-center">
          <p className="text-[#8A8278] text-sm tracking-wide">
            <T id="air_no_results" />
          </p>
          <button
            onClick={() => {
              setActiveRouteIndex(0);
              setActiveTypeIndex(0);
            }}
            className="mt-4 text-[11px] text-[#C8A951]/70 tracking-[0.15em] underline underline-offset-4"
          >
            <T id="air_reset_filters" />
          </button>
        </div>
      )}

      <p className="mt-6 text-[11px] text-[#8A8278]/60 tracking-wide">
        <T id="air_price_note" />
      </p>
    </div>
  );
}
