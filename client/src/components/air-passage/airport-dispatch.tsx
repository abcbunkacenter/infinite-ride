import { useState } from "react";
import { Separator } from "@/components/ui/separator";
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
} from "lucide-react";
import {
  serviceClasses,
  airports,
  type ServiceClass,
} from "./mock-data";
import { useLanguage } from "@/lib/language-context";
import { T, useT, L, localize } from "@/components/T";

function ServiceClassCard({
  svc,
  selected,
  onSelect,
}: {
  svc: ServiceClass;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left border transition-all duration-400 group ${
        selected
          ? "border-[#C8A951]/60 bg-[#C8A951]/5 shadow-[0_0_32px_rgba(200,169,81,0.1)]"
          : "border-white/8 bg-[#1C1C1C] hover:border-white/22 hover:bg-[#1F1F1F]"
      }`}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div
              className={`text-base font-light tracking-wide mb-0.5 transition-colors ${
                selected ? "text-[#C8A951]" : "text-[#F0EDE8]"
              }`}
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              <L en={svc.nameEN} ja={svc.nameJA} />
            </div>
            <div className="text-[11px] text-[#8A8278] font-light leading-snug">
              <L en={svc.subtitleEN} ja={svc.subtitleJA} />
            </div>
          </div>
          <div className="ml-3 shrink-0">
            <div
              className={`w-4 h-4 border-[1.5px] rounded-full transition-all mt-0.5 ${
                selected
                  ? "border-[#C8A951] bg-[#C8A951]"
                  : "border-white/25"
              }`}
            />
          </div>
        </div>

        <Separator className="bg-white/6 mb-3" />

        {/* Capacity row */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-[#8A8278]" />
            <span className="text-[11px] text-[#8A8278]">
              <L en={`Up to ${svc.maxPax} pax`} ja={`最大${svc.maxPax}名`} />
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Luggage className="w-3 h-3 text-[#8A8278]" />
            <span className="text-[11px] text-[#8A8278]">
              <L en={`Up to ${svc.maxLuggage} pieces`} ja={`最大${svc.maxLuggage}個`} />
            </span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {svc.featuresEN.map((feEN, i) => (
            <span
              key={feEN}
              className={`text-[10px] border px-2 py-0.5 tracking-wide transition-colors ${
                selected
                  ? "border-[#C8A951]/25 text-[#C8A951]/70"
                  : "border-white/8 text-[#8A8278]"
              }`}
            >
              <L en={feEN} ja={svc.featuresJA[i]} />
            </span>
          ))}
        </div>

        {/* Vehicle examples */}
        <div className="mb-3">
          <span className="text-[9px] text-[#8A8278]/60 tracking-[0.15em] uppercase mr-1.5">
            <T id="air_dispatch_vehicle_examples" />:
          </span>
          <span className="text-[10px] text-[#8A8278]/80 italic font-light">
            <L en={svc.vehicleExamplesEN} ja={svc.vehicleExamplesJA} />
          </span>
        </div>

        <Separator className="bg-white/6 mb-3" />

        {/* Price estimate */}
        <div className="flex items-baseline justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] text-[#8A8278]/70 tracking-[0.14em] uppercase border border-white/10 px-1.5 py-0.5">
              <T id="air_dispatch_estimate_label" />
            </span>
          </div>
          <span
            className={`text-lg font-light transition-colors ${
              selected ? "text-[#C8A951]" : "text-[#D4C9BB]"
            }`}
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            <L en={svc.estimateNoteEN} ja={svc.estimateNoteJA} />
          </span>
        </div>
      </div>
    </button>
  );
}

function FieldLabel({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 mb-2">
      <Icon className="w-3 h-3 text-[#8A8278]" />
      <span className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase">{children}</span>
    </div>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 focus:outline-none focus:border-[#C8A951]/40 transition-colors placeholder:text-[#8A8278]/45"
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
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 focus:outline-none focus:border-[#C8A951]/40 transition-colors"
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
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 pr-8 focus:outline-none focus:border-[#C8A951]/40 transition-colors"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8A8278] pointer-events-none" />
    </div>
  );
}

export function AirportDispatch() {
  const { language } = useLanguage();
  const t = useT();

  const [selectedClass, setSelectedClass] = useState<ServiceClass["id"] | null>(null);
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [airportCode, setAirportCode] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [passengerCount, setPassengerCount] = useState("");
  const [luggageCount, setLuggageCount] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleRequest = () => {
    console.log("[Air Passage — Airport Dispatch] Request Dispatch (placeholder):", {
      serviceClass: selectedClass,
      pickupAddress,
      dropoffAddress,
      airportCode,
      pickupDate,
      pickupTime,
      passengerCount,
      luggageCount,
      notes,
      status: "beta-placeholder — not submitted to backend",
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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
    label: localize({ EN: `${n} passenger${n > 1 ? "s" : ""}`, JA: `${n}名` }, language),
  }));

  const luggageOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    value: String(n),
    label: localize({ EN: `${n} piece${n !== 1 ? "s" : ""}`, JA: `${n}個` }, language),
  }));

  return (
    <div>
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-px bg-[#C8A951]/50" />
          <span className="text-[10px] text-[#C8A951]/70 tracking-[0.25em] uppercase">
            <T id="air_section_dispatch" />
          </span>
        </div>
        <h2
          className="text-2xl font-light text-[#F0EDE8] tracking-wide mb-2"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          <L en="Airport Limousine Dispatch" ja="空港送迎" />
        </h2>
        <p className="text-sm text-[#8A8278] font-light leading-relaxed max-w-xl">
          <T id="air_dispatch_desc" />
        </p>
      </div>

      {/* Shrine Schedule label — prominent callout */}
      <div className="mb-7 flex items-start gap-3 border border-[#C8A951]/18 bg-[#C8A951]/4 px-5 py-4">
        <Landmark className="w-4 h-4 text-[#C8A951]/60 mt-0.5 shrink-0" />
        <div>
          <div className="text-[11px] text-[#C8A951]/80 tracking-[0.18em] uppercase mb-1 font-medium">
            <T id="air_dispatch_shrine_schedule" />
          </div>
          <div className="text-[12px] text-[#8A8278] font-light leading-relaxed">
            <T id="air_dispatch_shrine_schedule_note" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* ── Form panel ── */}
        <div className="xl:col-span-2 border border-white/8 bg-[#1A1A1A]">
          <div className="px-6 pt-6 pb-4 border-b border-white/6">
            <span className="text-[10px] text-[#C8A951]/70 tracking-[0.2em] uppercase">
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

            {/* Passengers + Luggage */}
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
                className="w-full bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 focus:outline-none focus:border-[#C8A951]/40 transition-colors placeholder:text-[#8A8278]/45 resize-none"
              />
            </div>

            <Separator className="bg-white/6" />

            {/* Submit */}
            {submitted ? (
              <div className="border border-emerald-500/30 bg-emerald-500/5 px-4 py-3.5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[12px] text-emerald-300 tracking-wide leading-snug">
                  <T id="air_dispatch_success" />
                </span>
              </div>
            ) : (
              <button
                onClick={handleRequest}
                disabled={!isFormValid}
                className={`w-full py-4 text-[12px] tracking-[0.22em] uppercase transition-all duration-300 ${
                  isFormValid
                    ? "bg-[#C8A951]/15 border border-[#C8A951]/55 text-[#C8A951] hover:bg-[#C8A951]/22 hover:border-[#C8A951]/75"
                    : "bg-white/3 border border-white/8 text-[#8A8278]/50 cursor-not-allowed"
                }`}
              >
                <T id="air_dispatch_submit_btn_request" />
              </button>
            )}

            <p className="text-[10px] text-[#8A8278]/45 text-center tracking-wide leading-relaxed">
              <T id="air_dispatch_beta_note" />
            </p>
          </div>
        </div>

        {/* ── Service class selection ── */}
        <div className="xl:col-span-3 space-y-3">
          <div className="mb-4">
            <span className="text-[10px] text-[#8A8278] tracking-[0.18em] uppercase">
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
          <div className="border border-white/5 bg-[#161616] px-5 py-4 mt-2">
            <div className="flex items-start gap-2.5">
              <div className="w-1.5 h-1.5 bg-[#C8A951]/40 rounded-full mt-1.5 shrink-0" />
              <div>
                <div className="text-[10px] text-[#C8A951]/60 tracking-[0.15em] uppercase mb-1">
                  <T id="air_dispatch_estimate_label" />
                </div>
                <p className="text-[11px] text-[#8A8278] font-light leading-relaxed">
                  <T id="air_dispatch_estimate_note" />
                </p>
              </div>
            </div>
          </div>

          {/* Service areas */}
          <div className="border border-white/5 bg-[#161616] px-5 py-4">
            <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mb-3">
              <T id="air_dispatch_service_areas" />
            </div>
            <div className="grid grid-cols-2 gap-y-2">
              {[
                { en: "Tokyo / Kanagawa", ja: "東京・神奈川エリア" },
                { en: "Osaka / Kyoto / Kobe", ja: "大阪・京都・神戸エリア" },
                { en: "Fukuoka", ja: "福岡エリア" },
                { en: "Nagoya", ja: "名古屋エリア" },
                { en: "Sapporo", ja: "札幌エリア" },
                { en: "Naha / Okinawa", ja: "那覇・沖縄本島" },
              ].map(({ en, ja }) => (
                <div key={en} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#C8A951]/45 rounded-full shrink-0" />
                  <span className="text-[11px] text-[#8A8278] font-light">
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
