import { airPassageTheme } from "../styles/airPassageTheme";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export function SectionHeader({ eyebrow, title, subtitle }: Props) {
  const { colors } = airPassageTheme;

  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          color: colors.accent,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {eyebrow}
      </div>

      <h2
        style={{
          color: colors.textPrimary,
          fontSize: "1.5rem",
          fontWeight: 600,
          margin: 0,
          marginBottom: 10,
          lineHeight: 1.25,
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: colors.textSecondary,
          margin: 0,
          lineHeight: 1.65,
          maxWidth: 680,
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}
