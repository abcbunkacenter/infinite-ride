import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { EmptyLegDeals } from "@/components/air-passage/empty-leg-deals";
import { AirportDispatch } from "@/components/air-passage/airport-dispatch";
import { Plane, Car, Crown } from "lucide-react";

type Section = "empty-leg" | "dispatch";

const tabs: { id: Section; labelJa: string; labelEn: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "empty-leg", labelJa: "空席便", labelEn: "Empty Leg Deals", icon: Plane },
  { id: "dispatch", labelJa: "空港送迎", labelEn: "Airport Limousine", icon: Car },
];

export default function AirPassage() {
  const [activeSection, setActiveSection] = useState<Section>("empty-leg");

  return (
    <div className="min-h-screen" style={{ background: "#141414" }}>
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-3.5 h-3.5 text-[#C8A951]/60" />
            <span className="text-[10px] text-[#C8A951]/60 tracking-[0.3em] uppercase">
              Member Room — Air Passage
            </span>
            <div className="flex-1 max-w-24 h-px bg-[#C8A951]/20" />
          </div>

          <h1
            className="text-4xl md:text-5xl font-light text-[#F0EDE8] tracking-wide mb-4 leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Air Passage
            <span
              className="block text-xl md:text-2xl font-light mt-1"
              style={{
                background: "linear-gradient(135deg, #C8A951, #A88B3A, #C8A951)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              エアパッセージ
            </span>
          </h1>

          <p className="text-sm text-[#8A8278] font-light leading-relaxed max-w-2xl tracking-wide">
            空席便のご案内と専用リムジンによる空港送迎サービス。
            インフェネットライドのメンバー限定で、移動のすべてを整えます。
          </p>

          {/* Thin decorative rule */}
          <div className="mt-10 w-full h-px bg-gradient-to-r from-[#C8A951]/20 via-[#C8A951]/5 to-transparent" />
        </div>
      </section>

      {/* Section Tabs */}
      <section className="sticky top-16 z-30 border-b border-white/5" style={{ background: "#141414" }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id)}
                  className={`flex items-center gap-2.5 px-6 py-4 text-[11px] tracking-[0.18em] uppercase border-b-[1.5px] transition-all duration-300 ${
                    active
                      ? "border-[#C8A951] text-[#C8A951]"
                      : "border-transparent text-[#8A8278] hover:text-[#D4C9BB] hover:border-white/15"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{tab.labelJa}</span>
                  <span className="hidden md:inline text-[#8A8278]/60">·</span>
                  <span className="hidden md:inline text-[10px] tracking-[0.12em] normal-case text-[#8A8278]/60">
                    {tab.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {activeSection === "empty-leg" && <EmptyLegDeals />}
        {activeSection === "dispatch" && <AirportDispatch />}
      </main>

      {/* Footer strip */}
      <footer className="border-t border-white/5 px-4 py-8 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span
            className="text-xs text-[#8A8278] tracking-[0.15em]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            インフェネットライド — Air Passage
          </span>
          <span className="text-[10px] text-[#8A8278]/50 tracking-wide">
            メンバー専用 · Member Exclusive
          </span>
        </div>
      </footer>
    </div>
  );
}
