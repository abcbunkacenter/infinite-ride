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
import { dispatchVehicles, airports, type DispatchVehicle } from "./mock-data";

function VehicleCard({
  vehicle,
  selected,
  onSelect,
}: {
  vehicle: DispatchVehicle;
  selected: boolean;
  onSelect: () => void;
}) {
  const typeLabel: Record<DispatchVehicle["type"], string> = {
    sedan: "セダン",
    suv: "SUV",
    van: "バン",
    limousine: "リムジン",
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
              {vehicle.nameJa}
            </div>
            <div className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase">
              {typeLabel[vehicle.type]}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            {selected && vehicle.available && (
              <CheckCircle2 className="w-4 h-4 text-[#C8A951]" />
            )}
            {!vehicle.available && (
              <span className="text-[10px] text-[#8A8278] border border-white/10 px-2 py-0.5">
                手配中
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-[#8A8278]" />
            <span className="text-[11px] text-[#8A8278]">最大{vehicle.capacity}名</span>
          </div>
          {vehicle.available && (
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#8A8278]" />
              <span className="text-[11px] text-[#8A8278]">約{vehicle.etaMinutes}分で到着</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {vehicle.features.map((f) => (
            <span
              key={f}
              className="text-[10px] text-[#8A8278] border border-white/8 px-2 py-0.5 tracking-wide"
            >
              {f}
            </span>
          ))}
        </div>

        <Separator className="bg-white/6 mb-3" />

        <div className="flex items-baseline justify-between">
          <span className="text-[10px] text-[#8A8278] tracking-[0.12em] uppercase">基本料金</span>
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
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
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
          <option value="">選択してください</option>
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

  return (
    <div>
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-px bg-[#C8A951]/50" />
          <span className="text-[10px] text-[#C8A951]/70 tracking-[0.25em] uppercase">Section II</span>
        </div>
        <h2
          className="text-2xl font-light text-[#F0EDE8] tracking-wide mb-2"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          空港送迎
          <span className="text-base text-[#8A8278] ml-3 font-light tracking-[0.1em]">Airport Limousine Dispatch</span>
        </h2>
        <p className="text-sm text-[#8A8278] font-light leading-relaxed max-w-xl">
          ご自宅・ホテルから空港まで、または空港からご目的地まで。専任ドライバーが静かな移動空間をご提供いたします。
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Booking panel */}
        <div className="xl:col-span-2 border border-white/8 bg-[#1A1A1A]">
          <div className="px-6 pt-6 pb-4 border-b border-white/6">
            <span className="text-[10px] text-[#C8A951]/70 tracking-[0.2em] uppercase">配車予約</span>
          </div>

          <div className="px-6 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="乗車日"
                icon={Clock}
                type="date"
                value={pickupDate}
                onChange={setPickupDate}
              />
              <InputField
                label="乗車時刻"
                icon={Clock}
                type="time"
                value={pickupTime}
                onChange={setPickupTime}
              />
            </div>

            <InputField
              label="乗車場所"
              icon={MapPin}
              type="text"
              value={pickupLocation}
              onChange={setPickupLocation}
              placeholder="ご住所・ホテル名など"
            />

            <SelectField
              label="目的地（空港）"
              icon={MapPin}
              options={airports.map((a) => ({
                value: a.code,
                label: `${a.name}（${a.code}）`,
              }))}
              value={destinationAirport}
              onChange={setDestinationAirport}
            />

            <div className="grid grid-cols-2 gap-3">
              <SelectField
                label="乗客数"
                icon={Users}
                options={[1, 2, 3, 4, 5, 6].map((n) => ({
                  value: String(n),
                  label: `${n}名`,
                }))}
                value={passengerCount}
                onChange={setPassengerCount}
              />

              <SelectField
                label="手荷物"
                icon={Luggage}
                options={[
                  { value: "none", label: "なし" },
                  { value: "light", label: "軽量（1〜2個）" },
                  { value: "standard", label: "標準（3〜4個）" },
                  { value: "heavy", label: "大型（5個以上）" },
                ]}
                value={luggage}
                onChange={setLuggage}
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <CircleDot className="w-3 h-3 text-[#8A8278]" />
                <span className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase">備考</span>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="特別なご要望など（任意）"
                className="w-full bg-[#161616] border border-white/10 text-[#D4C9BB] text-sm font-light px-4 py-3 focus:outline-none focus:border-[#C8A951]/40 transition-colors placeholder:text-[#8A8278]/50 resize-none"
              />
            </div>

            {submitted ? (
              <div className="border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[12px] text-emerald-300 tracking-wide">
                  ご予約を受け付けました。担当者よりご連絡いたします。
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
                配車を手配する
              </button>
            )}

            <p className="text-[10px] text-[#8A8278]/50 text-center tracking-wide">
              ベータ版 — 確定前にスタッフより確認のご連絡をいたします
            </p>
          </div>
        </div>

        {/* Vehicle selection */}
        <div className="xl:col-span-3">
          <div className="mb-4">
            <span className="text-[10px] text-[#8A8278] tracking-[0.18em] uppercase">
              ご利用車両を選択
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
            <div className="text-[10px] text-[#8A8278] tracking-[0.15em] uppercase mb-2">サービス範囲</div>
            <div className="grid grid-cols-2 gap-y-1.5">
              {[
                "東京・神奈川エリア",
                "大阪・京都・神戸エリア",
                "福岡エリア",
                "名古屋エリア",
                "札幌エリア",
                "那覇・沖縄本島",
              ].map((area) => (
                <div key={area} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#C8A951]/50 rounded-full" />
                  <span className="text-[11px] text-[#8A8278]">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
