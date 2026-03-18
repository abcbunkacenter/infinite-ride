import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { EmptyLegDeals } from "@/components/air-passage/empty-leg-deals";
import { AirportDispatch } from "@/components/air-passage/airport-dispatch";
import { AP_VARS, ap } from "@/components/air-passage/theme";
import { Plane, Car, Crown } from "lucide-react";
import { T, L } from "@/components/T";

type Section = "empty-leg" | "dispatch";

const tabList: {
  id: Section;
  labelJA: string;
  labelEN: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "empty-leg", labelJA: "空席便", labelEN: "Empty Leg Deals", icon: Plane },
  { id: "dispatch",  labelJA: "空港送迎", labelEN: "Airport Limousine", icon: Car },
];

export default function AirPassage() {
  const [activeSection, setActiveSection] = useState<Section>("empty-leg");

  return (
    <div className="min-h-screen" style={{ ...AP_VARS, background: ap.bg }}>
      <Navigation />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-16 px-4"
        style={{ borderBottom: `1px solid ${ap.borderSubtle}` }}
      >
        <div className="max-w-6xl mx-auto">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-3.5 h-3.5" style={{ color: ap.accent60 }} />
            <span
              className="text-[10px] tracking-[0.3em] uppercase"
              style={{ color: ap.accent60 }}
            >
              <T id="air_passage_eyebrow" />
            </span>
            <div
              className="flex-1 max-w-24 h-px"
              style={{ background: ap.borderAccentLo }}
            />
          </div>

          {/* Title */}
          <h1
            className="text-4xl md:text-5xl font-light tracking-wide mb-4 leading-tight"
            style={{ fontFamily: "Playfair Display, serif", color: ap.textPrimary }}
          >
            <L en="Air Passage" ja="エアパッセージ" />
          </h1>

          {/* Description */}
          <p
            className="text-sm font-light leading-relaxed max-w-2xl tracking-wide"
            style={{ color: ap.textSecondary }}
          >
            <T id="air_passage_desc" />
          </p>

          {/* Decorative rule */}
          <div
            className="mt-10 w-full h-px"
            style={{
              background: `linear-gradient(to right, ${ap.borderAccentLo}, ${ap.borderSubtle}, transparent)`,
            }}
          />
        </div>
      </section>

      {/* ── Section Tabs ─────────────────────────────────────────────── */}
      <section
        className="sticky top-16 z-30"
        style={{ background: ap.bg, borderBottom: `1px solid ${ap.borderSubtle}` }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex">
            {tabList.map((tab) => {
              const Icon = tab.icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id)}
                  className="flex items-center gap-2.5 px-6 py-4 text-[11px] tracking-[0.18em] uppercase transition-all duration-300"
                  style={{
                    borderBottom: active
                      ? `1.5px solid ${ap.accent}`
                      : "1.5px solid transparent",
                    color: active ? ap.accent : ap.textSecondary,
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      (e.currentTarget as HTMLButtonElement).style.color = ap.textMuted;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      (e.currentTarget as HTMLButtonElement).style.color = ap.textSecondary;
                    }
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span><L en={tab.labelEN} ja={tab.labelJA} /></span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Main content ─────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {activeSection === "empty-leg" && <EmptyLegDeals />}
        {activeSection === "dispatch"  && <AirportDispatch />}
      </main>

      {/* ── Footer strip ─────────────────────────────────────────────── */}
      <footer
        className="px-4 py-8 mt-8"
        style={{ borderTop: `1px solid ${ap.borderSubtle}` }}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span
            className="text-xs tracking-[0.15em]"
            style={{ fontFamily: "Playfair Display, serif", color: ap.textSecondary }}
          >
            <T id="air_passage_footer" />
          </span>
          <span
            className="text-[10px] tracking-wide"
            style={{ color: ap.textDim }}
          >
            <T id="air_passage_member_exclusive" />
          </span>
        </div>
      </footer>
    </div>
  );
}
