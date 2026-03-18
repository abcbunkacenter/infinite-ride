import React from "react";
import { airPassageTheme } from "../styles/airPassageTheme";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ eyebrow, title, subtitle }: Props) {
  return (
    <div style={{ marginBottom: 20 }}>
      {eyebrow && (
        <div
          style={{
            color: airPassageTheme.colors.accent,
            fontSize: 12,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          {eyebrow}
        </div>
      )}
      <h2
        style={{
          color: airPassageTheme.colors.textPrimary,
          fontSize: "2rem",
          lineHeight: 1.1,
          margin: 0,
          fontWeight: 600,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            color: airPassageTheme.colors.textSecondary,
            marginTop: 12,
            marginBottom: 0,
            maxWidth: 760,
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
