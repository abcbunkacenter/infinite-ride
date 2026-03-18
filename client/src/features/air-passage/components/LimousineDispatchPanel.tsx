import { useState, type CSSProperties, type FormEvent } from "react";
import { airPassageTheme } from "../styles/airPassageTheme";
import type { LimousineDispatchRequest, LimousineClass } from "../types/airPassage";

type Props = {
  onSubmit: (payload: LimousineDispatchRequest) => Promise<void>;
};

const inputStyle: CSSProperties = {
  background: airPassageTheme.colors.panelAlt,
  color: airPassageTheme.colors.textPrimary,
  border: `1px solid ${airPassageTheme.colors.border}`,
  borderRadius: airPassageTheme.radius.input,
  padding: "12px 14px",
  width: "100%",
  outline: "none",
  fontSize: 14,
};

export function LimousineDispatchPanel({ onSubmit }: Props) {
  const { colors, radius, shadow } = airPassageTheme;

  const [form, setForm] = useState<LimousineDispatchRequest>({
    pickupAddress: "",
    dropoffAddress: "",
    airport: "Haneda",
    passengerCount: 2,
    luggageCount: 2,
    serviceClass: "Executive Sedan",
    scheduleReference: "Aligned to Shrine Schedule",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await onSubmit(form);
    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: `linear-gradient(180deg, ${colors.panelAlt} 0%, ${colors.panel} 100%)`,
        border: `1px solid ${colors.border}`,
        borderRadius: radius.card,
        padding: 20,
        boxShadow: shadow.soft,
      }}
    >
      <div
        style={{
          color: colors.textPrimary,
          fontSize: "1.2rem",
          fontWeight: 600,
          marginBottom: 14,
        }}
      >
        Airport Limousine Dispatch
      </div>

      <div
        style={{
          color: colors.textSecondary,
          marginBottom: 18,
          lineHeight: 1.6,
        }}
      >
        Private ground movement for arriving and departing members inside Japan.
        Schedule logic remains aligned to shrine itinerary handling.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
        <input
          style={inputStyle}
          placeholder="Pickup address"
          value={form.pickupAddress}
          onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })}
        />
        <input
          style={inputStyle}
          placeholder="Drop-off address"
          value={form.dropoffAddress}
          onChange={(e) => setForm({ ...form, dropoffAddress: e.target.value })}
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          <select
            style={{ ...inputStyle, appearance: "none" }}
            value={form.airport}
            onChange={(e) => setForm({ ...form, airport: e.target.value })}
          >
            {["Haneda", "Narita", "Kansai", "Chubu", "Fukuoka"].map((a) => (
              <option key={a} style={{ background: colors.panel }}>
                {a}
              </option>
            ))}
          </select>

          <select
            style={{ ...inputStyle, appearance: "none" }}
            value={form.serviceClass}
            onChange={(e) => setForm({ ...form, serviceClass: e.target.value as LimousineClass })}
          >
            {(["Executive Sedan", "Luxury Van", "Grand Cabin"] as LimousineClass[]).map((cls) => (
              <option key={cls} style={{ background: colors.panel }}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          <input
            style={inputStyle}
            type="number"
            min={1}
            max={8}
            placeholder="Passengers"
            value={form.passengerCount}
            onChange={(e) => setForm({ ...form, passengerCount: Number(e.target.value) })}
          />
          <input
            style={inputStyle}
            type="number"
            min={0}
            max={12}
            placeholder="Luggage"
            value={form.luggageCount}
            onChange={(e) => setForm({ ...form, luggageCount: Number(e.target.value) })}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          color: colors.accent,
          fontSize: 13,
          letterSpacing: "0.04em",
        }}
      >
        {form.scheduleReference}
      </div>

      <div
        style={{
          marginTop: 12,
          color: colors.textSecondary,
          fontSize: 14,
        }}
      >
        Estimated fare shown after live dispatch integration. Current beta uses request intake only.
      </div>

      {submitted ? (
        <div
          style={{
            marginTop: 18,
            padding: "12px 16px",
            background: colors.successBg,
            border: `1px solid ${colors.successBorder}`,
            borderRadius: radius.input,
            color: colors.success,
            fontSize: 14,
          }}
        >
          Dispatch request received. Concierge will confirm within 2 hours.
        </div>
      ) : (
        <button
          type="submit"
          disabled={submitting}
          style={{
            marginTop: 18,
            background: "transparent",
            color: submitting ? colors.textSecondary : colors.textPrimary,
            border: `1px solid ${colors.borderAccent}`,
            borderRadius: radius.pill,
            padding: "12px 18px",
            fontWeight: 700,
            cursor: submitting ? "default" : "pointer",
            fontSize: 14,
            opacity: submitting ? 0.6 : 1,
          }}
        >
          {submitting ? "Requesting…" : "Request Dispatch"}
        </button>
      )}
    </form>
  );
}
