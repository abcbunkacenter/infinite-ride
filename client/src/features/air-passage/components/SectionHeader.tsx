import { ap } from "../styles/airPassageTheme";
import { T, L } from "@/components/T";

interface SectionHeaderProps {
  /** Translation key for the small eyebrow label. */
  eyebrowId: string;
  /** Title text — bilingual. */
  titleEN: string;
  titleJA: string;
  /** Translation key for the body description paragraph. */
  descriptionId: string;
  /** Optional additional bottom margin class. Defaults to "mb-8". */
  className?: string;
}

/**
 * Shared section header used by EmptyLeg and LimousineDispatch sections.
 * Renders: decorative rule + eyebrow label | serif title | description.
 */
export function SectionHeader({
  eyebrowId,
  titleEN,
  titleJA,
  descriptionId,
  className = "mb-8",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-5 h-px" style={{ background: ap.accent60 }} />
        <span
          className="text-[10px] tracking-[0.25em] uppercase"
          style={{ color: ap.accent60 }}
        >
          <T id={eyebrowId as any} />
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
        <T id={descriptionId as any} />
      </p>
    </div>
  );
}
