import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import type { TranslationKey, Language } from "@/lib/translations";

interface TProps {
  id: TranslationKey;
  className?: string;
}

export function T({ id, className }: TProps) {
  const { language } = useLanguage();
  const entry = translations[id];
  if (!entry) return <>{id}</>;

  if (language === "PARALLEL") {
    return (
      <span className={className}>
        <span>{entry.EN}</span>
        <span className="block text-[0.85em] text-[#C8A951]/70 mt-0.5 leading-snug font-light">
          {entry.JA}
        </span>
      </span>
    );
  }

  return <>{language === "JA" ? entry.JA : entry.EN}</>;
}

export function useT() {
  const { language } = useLanguage();
  return (id: TranslationKey): string => {
    const entry = translations[id];
    if (!entry) return id;
    if (language === "PARALLEL") return `${entry.EN} | ${entry.JA}`;
    return language === "JA" ? entry.JA : entry.EN;
  };
}

export interface Bilingual {
  EN: string;
  JA: string;
}

export function localize(pair: Bilingual, language: Language): string {
  if (language === "JA") return pair.JA;
  if (language === "PARALLEL") return `${pair.EN} / ${pair.JA}`;
  return pair.EN;
}

export function localizeArray(pairs: Bilingual[], language: Language): string[] {
  return pairs.map((p) => localize(p, language));
}

interface LProps {
  en: string;
  ja: string;
  className?: string;
}

export function L({ en, ja, className }: LProps) {
  const { language } = useLanguage();
  if (language === "JA") return <>{ja}</>;
  if (language === "PARALLEL") {
    return (
      <span className={className}>
        <span>{en}</span>
        <span className="block text-[0.85em] text-[#C8A951]/70 mt-0.5 leading-snug font-light">
          {ja}
        </span>
      </span>
    );
  }
  return <>{en}</>;
}
