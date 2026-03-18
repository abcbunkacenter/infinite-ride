import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import {
  Car,
  Clock,
  Users,
  Luggage,
  MapPin,
  ChevronDown,
  CheckCircle2,
  CircleDot,
} from "lucide-react";
import { dispatchVehicles, airports, serviceAreasEN, serviceAreasJA, type DispatchVehicle } from "./mock-data";
import { useLanguage } from "@/lib/language-context";
import { T, useT, L, localize } from "@/components/T";

function VehicleCard({
  vehicle,
  selected,
  onSelect,
}: {
  vehicle: DispatchVehicle;
  selected: boolean;
  onSelect: () => void;
}) {
  const typeKeyMap: Record<DispatchVehicle["type"], "air_dispatch_vehicle_type_sedan" | "air_dispatch_vehicle_type_suv" | "air_dispatch_vehicle_type_van" | "air_dispatch_vehicle_type_limousine"> = {
    sedan: "air_dispatch_vehicle_type_sedan",
    suv: "air_dispatch_vehicle_type_suv",
    van: "air_dispatch_vehicle_type_van",
    limousine: "air_dispatch_vehicle_type_limousine",
  };

  return (
    <button
      onClick={vehicle.available ? onSelect : undefined}
      disabled={!vehicle.available}
      className={`w-full text-left border transition-all duration-400 ${
        !vehicle.available
          ? "border-white/4 bg-[#181818] opacity-40 cursor-not-allowed"
          : selected
          ? "border-[#C8A951]/50 bg-[#C8A951]/5 shadow-[0_0_24px_rgba(200,169,81,0.08)]"
          : "border-white/8 bg-[#1C1C1C] hover:border-white/20 hover:bg-[#202020]"
      }`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-sm text-[#F0EDE8] font-light tracking-wide mb-0.5">
              <L en={vehicle.name} ja={vehicle.nameJa} />
            </div>
            <div className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase">
              <T id={typeKeyMap[vehicle.type]} />
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            {selected && vehicle.available && (
              <CheckCircle2 className="w-4 h-4 text-[#C8A951]" />
            )}
            {!vehicle.available && (
              <span className="text-[10px] text-[#8A8278] border border-white/10 px-2 py-0.5">
                <T id="air_dispatch_unavailable" />
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-[#8A8278]" />
            <span className="text-[11px] text-[#8A8278]">
            <L en={`Up to ${vehicle.capacity} pax`} ja={`最大${vehicle.capacity}名`} />
          </span>
          </div>
          {vehicle.available && (
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[11px] text-[#8A8278]">
                <L en={`~${vehicle.etaMinutes} min ETA`} ja={`約${vehicle.etaMinutes}分で到着`} />
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {vehicle.featuresEN.map((feEN, i) => (
            <span
              key={feEN}
              className="text-[10px] text-[#8A8278] border border-white/8 px-2 py-0.5 tracking-wide"
            >
              <L en={feEN} ja={vehicle.featuresJA[i]} />
            </span>
          ))}
        </div>

        <Separator className="bg-white/6 mb-3" />

        <div className="flex items-baseline justify-between">
          <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase"><T id="air_dispatch_base_rate" /></span>
          <span
            className="text-lg font-light text-[#C8A951]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            ¥{vehicle.priceBase.toLocaleString()}
            <span className="text-[11px] text-[#8A8278] ml-1">+¥{vehicle.pricePerKm}/km</span>
          </span>
        </div>
      </div>
    </button>
  );
}

function SelectField({
  label,
  icon: Icon,
  options,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className="w-3 h-3 text-[#8A8278]" />
        <span className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase">{label}</span>
      </div>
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
    </div>
  );
}

function InputField({
  label,
  icon: Icon,
  type,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className="w-3 h-3 text-[#8A8278]" />
        <span className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase">{label}</span>
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 focus:outline-none focus:border-[#C8A951]/40 transition-colors placeholder:text-[#8A8278]/50"
      />
    </div>
  );
}

export function AirportDispatch() {
  const { language } = useLanguage();
  const t = useT();

  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destinationAirport, setDestinationAirport] = useState("");
  const [passengerCount, setPassengerCount] = useState("1");
  const [luggage, setLuggage] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSchedule = () => {
    const vehicle = dispatchVehicles.find((v) => v.id === selectedVehicle);
    console.log("[Air Passage — Airport Dispatch] Booking scheduled:", {
      vehicle: vehicle?.nameJa,
      pickupDate,
      pickupTime,
      pickupLocation,
      destinationAirport,
      passengerCount,
      luggage,
      notes,
      status: "beta-placeholder",
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const isFormValid =
    selectedVehicle && pickupDate && pickupTime && pickupLocation && destinationAirport;

  const airportOptions = airports.map((a) => ({
    value: a.code,
    label: `${localize({ EN: a.nameEN, JA: a.nameJA }, language)}（${a.code}）`,
  }));

  const passengerOptions = [1, 2, 3, 4, 5, 6].map((n) => ({
    value: String(n),
    label: localize({ EN: `${n}`, JA: `${n}名` }, language),
  }));

  const luggageOptions = [
    { value: "none", label: t("air_dispatch_luggage_none") },
    { value: "light", label: t("air_dispatch_luggage_light") },
    { value: "standard", label: t("air_dispatch_luggage_standard") },
    { value: "heavy", label: t("air_dispatch_luggage_heavy") },
  ];

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-px bg-[#C8A951]/50" />
          <span className="text-[10px] text-[#C8A951]/70 tracking-[0.25em] uppercase"><T id="air_section_dispatch" /></span>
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

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2 border border-white/8 bg-[#1A1A1A]">
          <div className="px-6 pt-6 pb-4 border-b border-white/6">
            <span className="text-[10px] text-[#C8A951]/70 tracking-[0.2em] uppercase"><T id="air_dispatch_booking_panel" /></span>
          </div>

          <div className="px-6 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label={t("air_dispatch_pickup_date")}
                icon={Clock}
                type="date"
                value={pickupDate}
                onChange={setPickupDate}
              />
              <InputField
                label={t("air_dispatch_pickup_time")}
                icon={Clock}
                type="time"
                value={pickupTime}
                onChange={setPickupTime}
              />
            </div>

            <InputField
              label={t("air_dispatch_pickup_location")}
              icon={MapPin}
              type="text"
              value={pickupLocation}
              onChange={setPickupLocation}
              placeholder={t("air_dispatch_pickup_placeholder")}
            />

            <SelectField
              label={t("air_dispatch_destination")}
              icon={MapPin}
              options={airportOptions}
              value={destinationAirport}
              onChange={setDestinationAirport}
              placeholder={t("air_dispatch_select_placeholder")}
            />

            <div className="grid grid-cols-2 gap-3">
              <SelectField
                label={t("air_dispatch_passengers")}
                icon={Users}
                options={passengerOptions}
                value={passengerCount}
                onChange={setPassengerCount}
                placeholder={t("air_dispatch_select_placeholder")}
              />

              <SelectField
                label={t("air_dispatch_luggage")}
                icon={Luggage}
                options={luggageOptions}
                value={luggage}
                onChange={setLuggage}
                placeholder={t("air_dispatch_select_placeholder")}
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <CircleDot className="w-3 h-3 text-[#8A8278]" />
                <span className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase"><T id="air_dispatch_notes" /></span>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder={t("air_dispatch_notes_placeholder")}
                className="w-full bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 focus:outline-none focus:border-[#C8A951]/40 transition-colors placeholder:text-[#8A8278]/50 resize-none"
              />
            </div>

            {submitted ? (
              <div className="border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[12px] text-emerald-300 tracking-wide">
                  <T id="air_dispatch_success" />
                </span>
              </div>
            ) : (
              <button
                onClick={handleSchedule}
                disabled={!isFormValid}
                className={`w-full py-3.5 text-[12px] tracking-[0.2em] uppercase transition-all duration-300 ${
                  isFormValid
                    ? "bg-[#C8A951]/15 border border-[#C8A951]/50 text-[#C8A951] hover:bg-[#C8A951]/22 hover:border-[#C8A951]/70"
                    : "bg-white/3 border border-white/8 text-[#8A8278] cursor-not-allowed"
                }`}
              >
                <T id="air_dispatch_submit_btn" />
              </button>
            )}

            <p className="text-[10px] text-[#8A8278]/50 text-center tracking-wide">
              <T id="air_dispatch_beta_note" />
            </p>
          </div>
        </div>

        <div className="xl:col-span-3">
          <div className="mb-4">
            <span className="text-[10px] text-[#8A8278] tracking-[0.18em] uppercase">
              <T id="air_dispatch_select_vehicle" />
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dispatchVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                selected={selectedVehicle === vehicle.id}
                onSelect={() =>
                  setSelectedVehicle(
                    selectedVehicle === vehicle.id ? null : vehicle.id
                  )
                }
              />
            ))}
          </div>

          <div className="mt-5 border border-white/5 bg-[#161616] px-5 py-4">
            <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mb-2">
              <T id="air_dispatch_service_areas" />
            </div>
            <div className="grid grid-cols-2 gap-y-1.5">
              {serviceAreasEN.map((areaEN, i) => (
                <div key={areaEN} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#C8A951]/50 rounded-full" />
                  <span className="text-[11px] text-[#8A8278]"><L en={areaEN} ja={serviceAreasJA[i]} /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
