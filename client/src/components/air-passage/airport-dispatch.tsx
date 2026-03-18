import { useState } from "react";
import {
  Car,
  Clock,
  Users,
  MapPin,
  ChevronDown,
  CheckCircle2,
  StickyNote,
  BriefcaseBusiness,
  CalendarClock,
  Landmark,
  Luggage,
  Loader2,
} from "lucide-react";
import {
  serviceClasses,
  airports,
  type ServiceClass,
} from "./mock-data";
import { airPassageService } from "./service";
import { ap, apStyles } from "./theme";
import { useLanguage } from "@/lib/language-context";
import { T, useT, L, localize } from "@/components/T";

// ─── Service Class Card ───────────────────────────────────────────────────────

function ServiceClassCard({
  svc,
  selected,
  onSelect,
}: {
  svc: ServiceClass;
  selected: boolean;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const cardStyle = selected
    ? apStyles.cardSelected
    : hovered
    ? { background: ap.panelHover, border: `1px solid ${ap.borderMid}` }
    : { background: ap.panel, border: `1px solid ${ap.border}` };

  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full text-left transition-all duration-400"
      style={cardStyle}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div
              className="text-base font-light tracking-wide mb-0.5 transition-colors"
              style={{
                fontFamily: "Playfair Display, serif",
                color: selected ? ap.accent : ap.textPrimary,
              }}
            >
              <L en={svc.nameEN} ja={svc.nameJA} />
            </div>
            <div
              className="text-[11px] font-light leading-snug"
              style={{ color: ap.textSecondary }}
            >
              <L en={svc.subtitleEN} ja={svc.subtitleJA} />
            </div>
          </div>

          {/* Radio indicator */}
          <div className="ml-3 shrink-0 mt-0.5">
            <div
              className="w-4 h-4 rounded-full border-[1.5px] transition-all"
              style={{
                borderColor: selected ? ap.accent : ap.borderMid,
                background: selected ? ap.accent : "transparent",
              }}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-3" style={{ background: ap.borderSubtle }} />

        {/* Capacity */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3" style={{ color: ap.textSecondary }} />
            <span className="text-[11px]" style={{ color: ap.textSecondary }}>
              <L en={`Up to ${svc.maxPax} pax`} ja={`最大${svc.maxPax}名`} />
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Luggage className="w-3 h-3" style={{ color: ap.textSecondary }} />
            <span className="text-[11px]" style={{ color: ap.textSecondary }}>
              <L en={`Up to ${svc.maxLuggage} pieces`} ja={`最大${svc.maxLuggage}個`} />
            </span>
          </div>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {svc.featuresEN.map((feEN, i) => (
            <span
              key={feEN}
              className="text-[10px] px-2 py-0.5 tracking-wide transition-colors"
              style={{
                color: selected ? ap.accent70 : ap.textSecondary,
                border: `1px solid ${selected ? ap.borderAccentLo : ap.borderSubtle}`,
              }}
            >
              <L en={feEN} ja={svc.featuresJA[i]} />
            </span>
          ))}
        </div>

        {/* Vehicle examples */}
        <div className="mb-3">
          <span
            className="text-[9px] tracking-[0.15em] uppercase mr-1.5"
            style={{ color: ap.textDim }}
          >
            <T id="air_dispatch_vehicle_examples" />:
          </span>
          <span
            className="text-[10px] italic font-light"
            style={{ color: ap.textSecondary }}
          >
            <L en={svc.vehicleExamplesEN} ja={svc.vehicleExamplesJA} />
          </span>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-3" style={{ background: ap.borderSubtle }} />

        {/* Price estimate */}
        <div className="flex items-baseline justify-between">
          <span
            className="text-[9px] tracking-[0.14em] uppercase px-1.5 py-0.5"
            style={{
              color: ap.textDim,
              border: `1px solid ${ap.borderSubtle}`,
            }}
          >
            <T id="air_dispatch_estimate_label" />
          </span>
          <span
            className="text-lg font-light transition-colors"
            style={{
              fontFamily: "Playfair Display, serif",
              color: selected ? ap.accent : ap.textMuted,
            }}
          >
            <L en={svc.estimateNoteEN} ja={svc.estimateNoteJA} />
          </span>
        </div>
      </div>
    </button>
  );
}

// ─── Shared field primitives ──────────────────────────────────────────────────

function FieldLabel({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 mb-2">
      <Icon className="w-3 h-3" style={{ color: ap.textSecondary }} />
      <span
        className="text-[10px] tracking-[0.15em] uppercase"
        style={{ color: ap.textSecondary }}
      >
        {children}
      </span>
    </div>
  );
}

const inputBaseStyle: React.CSSProperties = {
  width: "100%",
  background: ap.panelDeep,
  border: `1px solid ${ap.border}`,
  color: ap.textMuted,
  fontSize: "0.875rem",
  fontWeight: 300,
  padding: "0.75rem 1rem",
  outline: "none",
  transition: "border-color 0.2s",
};

function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...inputBaseStyle,
        borderColor: focused ? ap.borderAccent : ap.border,
      }}
    />
  );
}

function DateTimeInput({
  type,
  value,
  onChange,
}: {
  type: "date" | "time";
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...inputBaseStyle,
        borderColor: focused ? ap.borderAccent : ap.border,
      }}
    />
  );
}

function SelectInput({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputBaseStyle,
          paddingRight: "2rem",
          appearance: "none",
          borderColor: focused ? ap.borderAccent : ap.border,
        }}
      >
        <option value="" style={{ background: ap.panelDeep }}>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} style={{ background: ap.panelDeep }}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
        style={{ color: ap.textSecondary }}
      />
    </div>
  );
}

// ─── Airport Dispatch (main export) ──────────────────────────────────────────

export function AirportDispatch() {
  const { language } = useLanguage();
  const t = useT();

  const [selectedClass, setSelectedClass] = useState<ServiceClass["id"] | null>(null);
  const [pickupAddress, setPickupAddress]   = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [airportCode, setAirportCode]       = useState("");
  const [pickupDate, setPickupDate]         = useState("");
  const [pickupTime, setPickupTime]         = useState("");
  const [passengerCount, setPassengerCount] = useState("");
  const [luggageCount, setLuggageCount]     = useState("");
  const [notes, setNotes]                   = useState("");
  const [submitting, setSubmitting]         = useState(false);
  const [submitted, setSubmitted]           = useState(false);
  const [dispatchError, setDispatchError]   = useState<string | null>(null);
  const [confirmRef, setConfirmRef]         = useState<string | null>(null);

  const handleRequest = async () => {
    if (!selectedClass || submitting) return;
    setSubmitting(true);
    setDispatchError(null);

    const serviceClassId = selectedClass as
      | "executive-sedan"
      | "luxury-van"
      | "grand-cabin";

    const res = await airPassageService.requestLimousineDispatch({
      serviceClass:   serviceClassId,
      pickupAddress,
      dropoffAddress,
      airportCode:    airportCode || undefined,
      pickupDate,
      pickupTime,
      passengerCount: parseInt(passengerCount, 10) || 1,
      luggageCount:   parseInt(luggageCount, 10)   || 0,
      notes:          notes || undefined,
    });

    setSubmitting(false);

    if (res.ok && res.data) {
      setSubmitted(true);
      setConfirmRef(res.data.requestId);
    } else {
      setDispatchError(res.error ?? "Submission failed. Please try again.");
    }
  };

  const isFormValid =
    selectedClass &&
    pickupAddress.trim() &&
    (dropoffAddress.trim() || airportCode) &&
    pickupDate &&
    passengerCount;

  const airportOptions = airports.map((a) => ({
    value: a.code,
    label: `${localize({ EN: a.nameEN, JA: a.nameJA }, language)}（${a.code}）`,
  }));

  const passengerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    value: String(n),
    label: localize(
      { EN: `${n} passenger${n > 1 ? "s" : ""}`, JA: `${n}名` },
      language
    ),
  }));

  const luggageOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    value: String(n),
    label: localize({ EN: `${n} piece${n !== 1 ? "s" : ""}`, JA: `${n}個` }, language),
  }));

  return (
    <div>
      {/* ── Section header ── */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-px" style={{ background: ap.accent60 }} />
          <span
            className="text-[10px] tracking-[0.25em] uppercase"
            style={{ color: ap.accent60 }}
          >
            <T id="air_section_dispatch" />
          </span>
        </div>
        <h2
          className="text-2xl font-light tracking-wide mb-2"
          style={{ fontFamily: "Playfair Display, serif", color: ap.textPrimary }}
        >
          <L en="Airport Limousine Dispatch" ja="空港送迎" />
        </h2>
        <p
          className="text-sm font-light leading-relaxed max-w-xl"
          style={{ color: ap.textSecondary }}
        >
          <T id="air_dispatch_desc" />
        </p>
      </div>

      {/* ── Shrine Schedule callout ── */}
      <div
        className="mb-7 flex items-start gap-3 px-5 py-4"
        style={apStyles.shrineCallout}
      >
        <Landmark className="w-4 h-4 mt-0.5 shrink-0" style={{ color: ap.accent60 }} />
        <div>
          <div
            className="text-[11px] tracking-[0.18em] uppercase mb-1 font-medium"
            style={{ color: ap.accent80 }}
          >
            <T id="air_dispatch_shrine_schedule" />
          </div>
          <div
            className="text-[12px] font-light leading-relaxed"
            style={{ color: ap.textSecondary }}
          >
            <T id="air_dispatch_shrine_schedule_note" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* ── Form panel ── */}
        <div
          className="xl:col-span-2"
          style={{ border: `1px solid ${ap.border}`, background: ap.panelSurface }}
        >
          {/* Panel header */}
          <div
            className="px-6 pt-6 pb-4"
            style={{ borderBottom: `1px solid ${ap.borderSubtle}` }}
          >
            <span
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{ color: ap.accent60 }}
            >
              <T id="air_dispatch_booking_panel" />
            </span>
          </div>

          <div className="px-6 py-5 space-y-5">
            {/* Pickup address */}
            <div>
              <FieldLabel icon={MapPin}>
                <T id="air_dispatch_pickup_location" />
              </FieldLabel>
              <TextInput
                value={pickupAddress}
                onChange={setPickupAddress}
                placeholder={t("air_dispatch_pickup_placeholder")}
              />
            </div>

            {/* Drop-off address */}
            <div>
              <FieldLabel icon={MapPin}>
                <T id="air_dispatch_dropoff_location" />
              </FieldLabel>
              <TextInput
                value={dropoffAddress}
                onChange={setDropoffAddress}
                placeholder={t("air_dispatch_dropoff_placeholder")}
              />
            </div>

            {/* Airport selector */}
            <div>
              <FieldLabel icon={Car}>
                <T id="air_dispatch_destination" />
              </FieldLabel>
              <SelectInput
                value={airportCode}
                onChange={setAirportCode}
                placeholder={t("air_dispatch_select_placeholder")}
                options={airportOptions}
              />
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel icon={CalendarClock}>
                  <T id="air_dispatch_pickup_date" />
                </FieldLabel>
                <DateTimeInput type="date" value={pickupDate} onChange={setPickupDate} />
              </div>
              <div>
                <FieldLabel icon={Clock}>
                  <T id="air_dispatch_pickup_time" />
                </FieldLabel>
                <DateTimeInput type="time" value={pickupTime} onChange={setPickupTime} />
              </div>
            </div>

            {/* Passengers + Luggage count */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel icon={Users}>
                  <T id="air_dispatch_passengers" />
                </FieldLabel>
                <SelectInput
                  value={passengerCount}
                  onChange={setPassengerCount}
                  placeholder="—"
                  options={passengerOptions}
                />
              </div>
              <div>
                <FieldLabel icon={BriefcaseBusiness}>
                  <T id="air_dispatch_luggage_count" />
                </FieldLabel>
                <SelectInput
                  value={luggageCount}
                  onChange={setLuggageCount}
                  placeholder="—"
                  options={luggageOptions}
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <FieldLabel icon={StickyNote}>
                <T id="air_dispatch_notes" />
              </FieldLabel>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder={t("air_dispatch_notes_placeholder")}
                style={{
                  ...inputBaseStyle,
                  resize: "none",
                  height: "auto",
                }}
                onFocus={(e) => {
                  (e.target as HTMLTextAreaElement).style.borderColor = ap.borderAccent;
                }}
                onBlur={(e) => {
                  (e.target as HTMLTextAreaElement).style.borderColor = ap.border;
                }}
              />
            </div>

            {/* Divider */}
            <div className="h-px w-full" style={{ background: ap.borderSubtle }} />

            {/* Submit / confirmation */}
            {submitted ? (
              <div
                className="px-4 py-3.5 space-y-1.5"
                style={apStyles.successBox}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: ap.successText }} />
                  <span
                    className="text-[12px] tracking-wide leading-snug"
                    style={{ color: ap.successText }}
                  >
                    <T id="air_dispatch_success" />
                  </span>
                </div>
                {confirmRef && (
                  <div
                    className="text-[10px] tracking-[0.14em] pl-6.5"
                    style={{ color: ap.successText, opacity: 0.7 }}
                  >
                    Ref: {confirmRef}
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={handleRequest}
                  disabled={!isFormValid || submitting}
                  className="w-full py-4 text-[12px] tracking-[0.22em] uppercase transition-all duration-300 flex items-center justify-center gap-2.5"
                  style={
                    isFormValid && !submitting
                      ? apStyles.btnPrimary
                      : apStyles.btnDisabled
                  }
                  onMouseEnter={(e) => {
                    if (!isFormValid || submitting) return;
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = ap.accentTintHi;
                    el.style.borderColor = ap.borderAccentBright;
                  }}
                  onMouseLeave={(e) => {
                    if (!isFormValid || submitting) return;
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = ap.accentTintMid;
                    el.style.borderColor = ap.borderAccentHi;
                  }}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <T id="air_dispatch_submitting" />
                    </>
                  ) : (
                    <T id="air_dispatch_submit_btn_request" />
                  )}
                </button>
                {dispatchError && (
                  <p
                    className="text-[10px] text-center tracking-wide"
                    style={{ color: ap.statusFillingText }}
                  >
                    {dispatchError}
                  </p>
                )}
              </>
            )}

            <p className="text-[10px] text-center tracking-wide" style={{ color: ap.textDim }}>
              <T id="air_dispatch_beta_note" />
            </p>
          </div>
        </div>

        {/* ── Service class selection ── */}
        <div className="xl:col-span-3 space-y-3">
          <div className="mb-4">
            <span
              className="text-[10px] tracking-[0.18em] uppercase"
              style={{ color: ap.textSecondary }}
            >
              <T id="air_dispatch_service_class" />
            </span>
          </div>

          {serviceClasses.map((svc) => (
            <ServiceClassCard
              key={svc.id}
              svc={svc}
              selected={selectedClass === svc.id}
              onSelect={() =>
                setSelectedClass(selectedClass === svc.id ? null : svc.id)
              }
            />
          ))}

          {/* Estimate disclaimer */}
          <div className="px-5 py-4" style={apStyles.estimateBox}>
            <div className="flex items-start gap-2.5">
              <div
                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                style={{ background: ap.accent60 }}
              />
              <div>
                <div
                  className="text-[10px] tracking-[0.15em] uppercase mb-1"
                  style={{ color: ap.accent60 }}
                >
                  <T id="air_dispatch_estimate_label" />
                </div>
                <p
                  className="text-[11px] font-light leading-relaxed"
                  style={{ color: ap.textSecondary }}
                >
                  <T id="air_dispatch_estimate_note" />
                </p>
              </div>
            </div>
          </div>

          {/* Service areas */}
          <div className="px-5 py-4" style={apStyles.estimateBox}>
            <div
              className="text-[10px] tracking-[0.15em] uppercase mb-3"
              style={{ color: ap.textSecondary }}
            >
              <T id="air_dispatch_service_areas" />
            </div>
            <div className="grid grid-cols-2 gap-y-2">
              {[
                { en: "Tokyo / Kanagawa",    ja: "東京・神奈川エリア" },
                { en: "Osaka / Kyoto / Kobe", ja: "大阪・京都・神戸エリア" },
                { en: "Fukuoka",             ja: "福岡エリア" },
                { en: "Nagoya",              ja: "名古屋エリア" },
                { en: "Sapporo",             ja: "札幌エリア" },
                { en: "Naha / Okinawa",      ja: "那覇・沖縄本島" },
              ].map(({ en, ja }) => (
                <div key={en} className="flex items-center gap-2">
                  <div
                    className="w-1 h-1 rounded-full shrink-0"
                    style={{ background: ap.accent60 }}
                  />
                  <span
                    className="text-[11px] font-light"
                    style={{ color: ap.textSecondary }}
                  >
                    <L en={en} ja={ja} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
