import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  Users,
  Filter,
  Plane,
  CalendarDays,
  Loader2,
} from "lucide-react";
import {
  emptyLegDeals,
  aircraftTypeFiltersEN,
  aircraftTypeFiltersJA,
  routeFiltersEN,
  routeFiltersJA,
  type EmptyLegDeal,
} from "./mock-data";
import { airPassageService } from "./service";
import { ap, apStyles } from "./theme";
import { useLanguage } from "@/lib/language-context";
import { T, L, localize } from "@/components/T";

// ─── Status config via theme tokens ──────────────────────────────────────────

const statusStyle = {
  available: {
    key: "air_status_available" as const,
    color: ap.statusAvailText,
    border: ap.statusAvailBorder,
    bg: ap.statusAvailBg,
  },
  limited: {
    key: "air_status_limited" as const,
    color: ap.statusLimitedText,
    border: ap.statusLimitedBorder,
    bg: ap.statusLimitedBg,
  },
  filling: {
    key: "air_status_filling" as const,
    color: ap.statusFillingText,
    border: ap.statusFillingBorder,
    bg: ap.statusFillingBg,
  },
};

// ─── Empty Leg Card ───────────────────────────────────────────────────────────

function EmptyLegCard({ deal }: { deal: EmptyLegDeal }) {
  const [hovered, setHovered] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const s = statusStyle[deal.status];

  const handleInquire = async () => {
    if (submitting || submitted) return;
    setSubmitting(true);
    setSubmitError(null);

    const res = await airPassageService.submitEmptyLegInterest({
      dealId: deal.id,
      preferredContact: "in-app",
    });

    setSubmitting(false);

    if (res.ok) {
      setSubmitted(true);
    } else {
      setSubmitError(res.error ?? "Unknown error");
    }
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="transition-all duration-500"
      style={{
        background: ap.panel,
        border: `1px solid ${hovered ? ap.borderAccent : ap.border}`,
        boxShadow: hovered ? `0 8px 40px rgba(0,0,0,0.45)` : "none",
      }}
    >
      {/* ── Route header ── */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between mb-4">

          {/* From → To */}
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div
                className="text-2xl font-light tracking-widest"
                style={{ fontFamily: "Playfair Display, serif", color: ap.textPrimary }}
              >
                {deal.fromCode}
              </div>
              <div
                className="text-[10px] tracking-[0.15em] uppercase mt-0.5"
                style={{ color: ap.textSecondary }}
              >
                <L en={deal.fromEN} ja={deal.fromJA} />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 px-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-px" style={{ background: ap.borderAccent }} />
                <Plane
                  className="w-3.5 h-3.5 rotate-90 -translate-y-px"
                  style={{ color: ap.accent60 }}
                />
                <div className="w-8 h-px" style={{ background: ap.borderAccent }} />
              </div>
              <span
                className="text-[10px] tracking-[0.12em]"
                style={{ color: ap.textSecondary }}
              >
                {deal.flightDuration}
              </span>
            </div>

            <div className="text-center">
              <div
                className="text-2xl font-light tracking-widest"
                style={{ fontFamily: "Playfair Display, serif", color: ap.textPrimary }}
              >
                {deal.toCode}
              </div>
              <div
                className="text-[10px] tracking-[0.15em] uppercase mt-0.5"
                style={{ color: ap.textSecondary }}
              >
                <L en={deal.toEN} ja={deal.toJA} />
              </div>
            </div>
          </div>

          {/* Status badge */}
          <div
            className="text-[11px] tracking-[0.1em] px-2.5 py-1 shrink-0"
            style={{
              color: s.color,
              border: `1px solid ${s.border}`,
              background: s.bg,
            }}
          >
            <T id={s.key} />
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full" style={{ background: ap.borderSubtle }} />

        {/* ── Details grid ── */}
        <div className="grid grid-cols-3 gap-4 py-4">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3" style={{ color: ap.textSecondary }} />
              <span
                className="text-[10px] tracking-[0.12em] uppercase"
                style={{ color: ap.textSecondary }}
              >
                <T id="air_departure" />
              </span>
            </div>
            <div className="text-sm font-light" style={{ color: ap.textMuted }}>
              <L en={deal.departureDateEN} ja={deal.departureDateJA} />
            </div>
            <div
              className="text-base font-light tracking-wider"
              style={{ color: ap.textPrimary }}
            >
              {deal.departureTime}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Plane className="w-3 h-3" style={{ color: ap.textSecondary }} />
              <span
                className="text-[10px] tracking-[0.12em] uppercase"
                style={{ color: ap.textSecondary }}
              >
                <T id="air_aircraft_label" />
              </span>
            </div>
            <div className="text-sm font-light leading-snug" style={{ color: ap.textMuted }}>
              <L en={deal.aircraftEN} ja={deal.aircraftJA} />
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: ap.textSecondary }}>
              <L en={deal.aircraftTypeEN} ja={deal.aircraftTypeJA} />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Users className="w-3 h-3" style={{ color: ap.textSecondary }} />
              <span
                className="text-[10px] tracking-[0.12em] uppercase"
                style={{ color: ap.textSecondary }}
              >
                <T id="air_seats_label" />
              </span>
            </div>
            <div className="text-xl font-light" style={{ color: ap.textPrimary }}>
              {deal.seatsAvailable}
              <span className="text-sm ml-1" style={{ color: ap.textSecondary }}>
                / {deal.totalSeats}
              </span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {deal.tagsEN.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {deal.tagsEN.map((tagEN, i) => (
              <span
                key={tagEN}
                className="text-[10px] tracking-[0.1em] px-2 py-0.5"
                style={{
                  color: ap.accent70,
                  border: `1px solid ${ap.borderAccentLo}`,
                }}
              >
                <L en={tagEN} ja={deal.tagsJA[i]} />
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Price + CTA ── */}
      <div className="px-6 pb-6 flex items-center justify-between gap-4">
        <div className="shrink-0">
          <div
            className="text-[10px] tracking-[0.15em] uppercase mb-0.5"
            style={{ color: ap.textSecondary }}
          >
            <T id="air_per_seat" />
          </div>
          <div
            className="text-2xl font-light tracking-wide"
            style={{ fontFamily: "Playfair Display, serif", color: ap.accent }}
          >
            ¥{deal.pricePerSeat.toLocaleString()}
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 min-w-0">
          {submitted ? (
            <div
              className="flex items-center gap-2 px-3 py-2 text-[11px] tracking-wide"
              style={apStyles.successBox}
            >
              <T id="air_inquire_sent" />
            </div>
          ) : (
            <button
              onClick={handleInquire}
              disabled={submitting}
              className="group/btn flex items-center gap-2.5 px-5 py-2.5 text-[12px] tracking-[0.18em] uppercase transition-all duration-300"
              style={{
                border: `1px solid ${ap.borderAccent}`,
                color: ap.accent,
                opacity: submitting ? 0.6 : 1,
                cursor: submitting ? "default" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (submitting) return;
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = ap.accentTintLo;
                el.style.borderColor = ap.borderAccentHi;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "transparent";
                el.style.borderColor = ap.borderAccent;
              }}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <T id="air_inquire_sending" />
                </>
              ) : (
                <>
                  <T id="air_inquire_btn" />
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          )}
          {submitError && (
            <span className="text-[10px] tracking-wide" style={{ color: ap.statusFillingText }}>
              {submitError}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Filter Pill ──────────────────────────────────────────────────────────────

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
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

// ─── Section header shared component ─────────────────────────────────────────

function SectionHeader({
  eyebrowKey,
  titleEN,
  titleJA,
  descKey,
}: {
  eyebrowKey: string;
  titleEN: string;
  titleJA: string;
  descKey: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-5 h-px" style={{ background: ap.accent60 }} />
        <span
          className="text-[10px] tracking-[0.25em] uppercase"
          style={{ color: ap.accent60 }}
        >
          <T id={eyebrowKey as any} />
        </span>
      </div>
      <h2
        className="text-2xl font-light tracking-wide mb-2"
        style={{ fontFamily: "Playfair Display, serif", color: ap.textPrimary }}
      >
        <L en={titleEN} ja={titleJA} />
      </h2>
      <p
        className="text-sm font-light leading-relaxed max-w-xl"
        style={{ color: ap.textSecondary }}
      >
        <T id={descKey as any} />
      </p>
    </div>
  );
}

// ─── Empty Leg Deals (main export) ───────────────────────────────────────────

export function EmptyLegDeals() {
  const { language } = useLanguage();
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [activeTypeIndex, setActiveTypeIndex] = useState(0);

  const filtered = emptyLegDeals.filter((d) => {
    const routeEN = routeFiltersEN[activeRouteIndex];
    const typeEN  = aircraftTypeFiltersEN[activeTypeIndex];

    const routeMatch =
      routeEN === "All" ||
      (routeEN === "To Amami-Ōshima" && d.toCode === "ASJ") ||
      (routeEN === "From Tokyo"      && d.fromCode === "HND") ||
      (routeEN === "From Osaka"      && d.fromCode === "ITM") ||
      (routeEN === "From Fukuoka"    && d.fromCode === "FUK");

    const typeMatch = typeEN === "All" || d.aircraftTypeEN === typeEN;

    return routeMatch && typeMatch;
  });

  return (
    <div>
      <SectionHeader
        eyebrowKey="air_section_empty_leg"
        titleEN="Empty Leg"
        titleJA="空席便"
        descKey="air_empty_leg_desc"
      />

      {/* ── Filters ── */}
      <div className="mb-6 space-y-3">
        {[
          {
            filtersEN: routeFiltersEN,
            filtersJA: routeFiltersJA,
            activeIdx: activeRouteIndex,
            setIdx: setActiveRouteIndex,
            labelKey: "air_filter_route",
          },
          {
            filtersEN: aircraftTypeFiltersEN,
            filtersJA: aircraftTypeFiltersJA,
            activeIdx: activeTypeIndex,
            setIdx: setActiveTypeIndex,
            labelKey: "air_filter_aircraft",
          },
        ].map(({ filtersEN, filtersJA, activeIdx, setIdx, labelKey }) => (
          <div key={labelKey} className="flex items-center gap-3 flex-wrap">
            <div
              className="flex items-center gap-1.5"
              style={{ color: ap.textSecondary }}
            >
              <Filter className="w-3 h-3" />
              <span className="text-[10px] tracking-[0.15em] uppercase">
                <T id={labelKey as any} />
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

      {/* ── Cards grid ── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((deal) => (
            <EmptyLegCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <div
          className="py-16 text-center"
          style={{ border: `1px solid ${ap.borderSubtle}` }}
        >
          <p className="text-sm tracking-wide" style={{ color: ap.textSecondary }}>
            <T id="air_no_results" />
          </p>
          <button
            onClick={() => {
              setActiveRouteIndex(0);
              setActiveTypeIndex(0);
            }}
            className="mt-4 text-[11px] tracking-[0.15em] underline underline-offset-4"
            style={{ color: ap.accent70 }}
          >
            <T id="air_reset_filters" />
          </button>
        </div>
      )}

      {/* Footnote */}
      <p className="mt-6 text-[11px] tracking-wide" style={{ color: ap.textDim }}>
        <T id="air_price_note" />
      </p>
    </div>
  );
}
