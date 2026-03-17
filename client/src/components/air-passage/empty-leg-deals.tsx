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
  aircraftTypeFilters,
  routeFilters,
  type EmptyLegDeal,
} from "./mock-data";

const statusConfig = {
  available: { label: "空席あり", color: "text-emerald-400 border-emerald-400/30 bg-emerald-400/8" },
  limited: { label: "残席わずか", color: "text-amber-400 border-amber-400/30 bg-amber-400/8" },
  filling: { label: "満席間近", color: "text-rose-400 border-rose-400/30 bg-rose-400/8" },
};

function EmptyLegCard({ deal }: { deal: EmptyLegDeal }) {
  const status = statusConfig[deal.status];

  const handleInquire = () => {
    console.log("[Air Passage — Empty Leg] Inquiry initiated:", {
      dealId: deal.id,
      route: `${deal.fromCode} → ${deal.toCode}`,
      date: deal.departureDate,
      aircraft: deal.aircraft,
      pricePerSeat: deal.pricePerSeat,
    });
  };

  return (
    <div className="group border border-white/8 bg-[#1C1C1C] hover:border-[#C8A951]/30 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
      {/* Route header */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-light text-[#F0EDE8] tracking-widest" style={{ fontFamily: "Playfair Display, serif" }}>
                {deal.fromCode}
              </div>
              <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mt-0.5">
                {deal.from}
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
                {deal.to}
              </div>
            </div>
          </div>

          <div className={`text-[11px] tracking-[0.1em] border px-2.5 py-1 ${status.color}`}>
            {status.label}
          </div>
        </div>

        <Separator className="bg-white/6" />

        {/* Details row */}
        <div className="grid grid-cols-3 gap-4 py-4">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase">出発日時</span>
            </div>
            <div className="text-sm text-[#D4C9BB] font-light">{deal.departureDate}</div>
            <div className="text-base text-[#F0EDE8] font-light tracking-wider">{deal.departureTime}</div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Plane className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase">機材</span>
            </div>
            <div className="text-sm text-[#D4C9BB] font-light leading-snug">{deal.aircraft}</div>
            <div className="text-[11px] text-[#8A8278] mt-0.5">{deal.aircraftType}</div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Users className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase">空席</span>
            </div>
            <div className="text-xl font-light text-[#F0EDE8]">
              {deal.seatsAvailable}
              <span className="text-sm text-[#8A8278] ml-1">/ {deal.totalSeats}</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {deal.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {deal.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-[0.1em] text-[#C8A951]/70 border border-[#C8A951]/20 px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Price + CTA */}
      <div className="px-6 pb-6 flex items-center justify-between">
        <div>
          <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mb-0.5">1席あたり</div>
          <div className="text-2xl font-light text-[#C8A951] tracking-wide" style={{ fontFamily: "Playfair Display, serif" }}>
            ¥{deal.pricePerSeat.toLocaleString()}
          </div>
        </div>

        <button
          onClick={handleInquire}
          className="group/btn flex items-center gap-2.5 border border-[#C8A951]/40 text-[#C8A951] px-5 py-2.5 text-[12px] tracking-[0.18em] uppercase hover:bg-[#C8A951]/10 hover:border-[#C8A951]/70 transition-all duration-300"
        >
          打診する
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
  const [activeRoute, setActiveRoute] = useState("すべて");
  const [activeType, setActiveType] = useState("すべて");

  const filtered = emptyLegDeals.filter((d) => {
    const routeMatch =
      activeRoute === "すべて" ||
      (activeRoute === "奄美大島行き" && d.toCode === "ASJ") ||
      (activeRoute === "東京発" && d.fromCode === "HND") ||
      (activeRoute === "大阪発" && d.fromCode === "ITM") ||
      (activeRoute === "福岡発" && d.fromCode === "FUK");

    const typeMatch =
      activeType === "すべて" || d.aircraftType === activeType;

    return routeMatch && typeMatch;
  });

  return (
    <div>
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-px bg-[#C8A951]/50" />
          <span className="text-[10px] text-[#C8A951]/70 tracking-[0.25em] uppercase">Section I</span>
        </div>
        <h2
          className="text-2xl font-light text-[#F0EDE8] tracking-wide mb-2"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          空席便
          <span className="text-base text-[#8A8278] ml-3 font-light tracking-[0.1em]">Empty Leg</span>
        </h2>
        <p className="text-sm text-[#8A8278] font-light leading-relaxed max-w-xl">
          チャーター便の帰路空席をメンバー限定でご案内しております。通常チャーター料金の大幅割引でご利用いただけます。
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-[#8A8278]">
            <Filter className="w-3 h-3" />
            <span className="text-[10px] tracking-[0.15em] uppercase">路線</span>
          </div>
          {routeFilters.map((f) => (
            <FilterPill
              key={f}
              label={f}
              active={activeRoute === f}
              onClick={() => setActiveRoute(f)}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-[#8A8278]">
            <Filter className="w-3 h-3" />
            <span className="text-[10px] tracking-[0.15em] uppercase">機材</span>
          </div>
          {aircraftTypeFilters.map((f) => (
            <FilterPill
              key={f}
              label={f}
              active={activeType === f}
              onClick={() => setActiveType(f)}
            />
          ))}
        </div>
      </div>

      {/* Cards grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((deal) => (
            <EmptyLegCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <div className="border border-white/6 py-16 text-center">
          <p className="text-[#8A8278] text-sm tracking-wide">
            該当する空席便が見つかりませんでした
          </p>
          <button
            onClick={() => {
              setActiveRoute("すべて");
              setActiveType("すべて");
            }}
            className="mt-4 text-[11px] text-[#C8A951]/70 tracking-[0.15em] underline underline-offset-4"
          >
            フィルターをリセット
          </button>
        </div>
      )}

      <p className="mt-6 text-[11px] text-[#8A8278]/60 tracking-wide">
        ※ 空席便の料金・空席数はリアルタイムで変動します。打診後に最新情報をご案内いたします。
      </p>
    </div>
  );
}
