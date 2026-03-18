import { useState } from "react";
import { ArrowRight, Users, Plane, CalendarDays, Loader2 } from "lucide-react";
import type { EmptyLegDeal } from "../types/airPassage";
import { airPassageService } from "../services/airPassageService";
import { ap, apStyles } from "../styles/airPassageTheme";
import { T, L } from "@/components/T";

// ─── Status style map ─────────────────────────────────────────────────────────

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

// ─── Props ────────────────────────────────────────────────────────────────────

export interface EmptyLegCardProps {
  deal: EmptyLegDeal;
}

// ─── EmptyLegCard ─────────────────────────────────────────────────────────────

/**
 * Renders a single empty leg flight deal card.
 * Manages its own inquiry submission state (submitting / submitted / error).
 * Calls airPassageService.submitEmptyLegInterest() on inquire.
 */
export function EmptyLegCard({ deal }: EmptyLegCardProps) {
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
        boxShadow: hovered ? "0 8px 40px rgba(0,0,0,0.45)" : "none",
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
              <div className="text-[10px] tracking-[0.15em] uppercase mt-0.5" style={{ color: ap.textSecondary }}>
                <L en={deal.fromEN} ja={deal.fromJA} />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 px-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-px" style={{ background: ap.borderAccent }} />
                <Plane className="w-3.5 h-3.5 rotate-90 -translate-y-px" style={{ color: ap.accent60 }} />
                <div className="w-8 h-px" style={{ background: ap.borderAccent }} />
              </div>
              <span className="text-[10px] tracking-[0.12em]" style={{ color: ap.textSecondary }}>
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
              <div className="text-[10px] tracking-[0.15em] uppercase mt-0.5" style={{ color: ap.textSecondary }}>
                <L en={deal.toEN} ja={deal.toJA} />
              </div>
            </div>
          </div>

          {/* Status badge */}
          <div
            className="text-[11px] tracking-[0.1em] px-2.5 py-1 shrink-0"
            style={{ color: s.color, border: `1px solid ${s.border}`, background: s.bg }}
          >
            <T id={s.key} />
          </div>
        </div>

        {/* Thin divider */}
        <div className="h-px w-full" style={{ background: ap.borderSubtle }} />

        {/* ── Details grid ── */}
        <div className="grid grid-cols-3 gap-4 py-4">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <CalendarDays className="w-3 h-3" style={{ color: ap.textSecondary }} />
              <span className="text-[10px] tracking-[0.12em] uppercase" style={{ color: ap.textSecondary }}>
                <T id="air_departure" />
              </span>
            </div>
            <div className="text-sm font-light" style={{ color: ap.textMuted }}>
              <L en={deal.departureDateEN} ja={deal.departureDateJA} />
            </div>
            <div className="text-base font-light tracking-wider" style={{ color: ap.textPrimary }}>
              {deal.departureTime}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Plane className="w-3 h-3" style={{ color: ap.textSecondary }} />
              <span className="text-[10px] tracking-[0.12em] uppercase" style={{ color: ap.textSecondary }}>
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
              <span className="text-[10px] tracking-[0.12em] uppercase" style={{ color: ap.textSecondary }}>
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
                style={{ color: ap.accent70, border: `1px solid ${ap.borderAccentLo}` }}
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
          <div className="text-[10px] tracking-[0.15em] uppercase mb-0.5" style={{ color: ap.textSecondary }}>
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
