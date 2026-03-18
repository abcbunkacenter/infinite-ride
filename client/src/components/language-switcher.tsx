import { useLanguage } from "@/lib/language-context";
import type { Language } from "@/lib/translations";

const OPTIONS: { value: Language; label: string }[] = [
  { value: "EN", label: "English" },
  { value: "JA", label: "日本語" },
  { value: "PARALLEL", label: "EN｜JA" },
];

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`flex items-center rounded-full border border-primary/30 overflow-hidden bg-infinity-black/60 backdrop-blur-sm ${className}`}>
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setLanguage(opt.value)}
          className={`px-2.5 py-1 text-[11px] tracking-widest font-medium transition-all duration-200 ${
            language === opt.value
              ? "bg-gradient-gold text-infinity-black"
              : "text-muted-foreground hover:text-primary"
          }`}
          aria-label={opt.label}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
