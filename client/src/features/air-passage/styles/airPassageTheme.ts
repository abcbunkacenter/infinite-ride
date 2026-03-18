/**
 * Air Passage — Design Token System
 *
 * Two export shapes, both drawing from the same shibui palette:
 *
 *   airPassageTheme  — structured object (colors, radius, shadow) used directly
 *                      in inline style props by the new components.
 *
 *   AP_VARS / ap / apStyles — CSS custom property system retained for
 *                             compatibility with any components that use it.
 *
 * To retheme: edit the RAW block. Everything else updates automatically.
 */

// ─── Raw palette ──────────────────────────────────────────────────────────────

const RAW = {
  bg:                  "#111313",
  panel:               "#1C1D1D",
  panelAlt:            "#191A1A",
  panelDeep:           "#141515",
  panelHover:          "#212222",
  panelDisabled:       "#181919",

  accent:              "#B89761",
  accent80:            "rgba(184,151,97,0.80)",
  accent70:            "rgba(184,151,97,0.70)",
  accent60:            "rgba(184,151,97,0.60)",
  accentTintHi:        "rgba(184,151,97,0.22)",
  accentTintMid:       "rgba(184,151,97,0.15)",
  accentTintLo:        "rgba(184,151,97,0.08)",
  accentTintXs:        "rgba(184,151,97,0.04)",

  border:              "rgba(148,140,132,0.14)",
  borderSubtle:        "rgba(148,140,132,0.07)",
  borderMid:           "rgba(148,140,132,0.22)",
  borderAccentLo:      "rgba(184,151,97,0.18)",
  borderAccent:        "rgba(184,151,97,0.40)",
  borderAccentHi:      "rgba(184,151,97,0.60)",
  borderAccentBright:  "rgba(184,151,97,0.78)",

  textPrimary:         "#EDE8DF",
  textMuted:           "#C4BAB0",
  textSecondary:       "#9A9089",
  textDim:             "rgba(154,144,137,0.52)",

  badge:               "rgba(148,140,132,0.10)",

  success:             "#3E7A61",
  successBg:           "rgba(62,122,97,0.08)",
  successBorder:       "rgba(62,122,97,0.28)",
  successText:         "#7AB5A0",

  statusAvailText:     "#7AB5A0",
  statusAvailBorder:   "rgba(62,122,97,0.30)",
  statusAvailBg:       "rgba(62,122,97,0.07)",
  statusLimitedText:   "#C4A96A",
  statusLimitedBorder: "rgba(196,169,106,0.30)",
  statusLimitedBg:     "rgba(196,169,106,0.07)",
  statusFillingText:   "#B07070",
  statusFillingBorder: "rgba(176,112,112,0.30)",
  statusFillingBg:     "rgba(176,112,112,0.07)",
} as const;

// ─── Structured theme object ──────────────────────────────────────────────────
// Used directly in inline style props: airPassageTheme.colors.accent, etc.

export const airPassageTheme = {
  colors: {
    bg:            RAW.bg,
    panel:         RAW.panel,
    panelAlt:      RAW.panelAlt,
    panelDeep:     RAW.panelDeep,
    border:        RAW.border,
    borderAccent:  RAW.borderAccent,
    accent:        RAW.accent,
    textPrimary:   RAW.textPrimary,
    textMuted:     RAW.textMuted,
    textSecondary: RAW.textSecondary,
    textDim:       RAW.textDim,
    badge:         RAW.badge,
    success:       RAW.successText,
    successBg:     RAW.successBg,
    successBorder: RAW.successBorder,
  },
  radius: {
    card:  16,
    pill:  999,
    input: 8,
  },
  shadow: {
    soft: "0 4px 24px rgba(0,0,0,0.35)",
    deep: "0 8px 40px rgba(0,0,0,0.50)",
  },
} as const;

// ─── CSS custom property injection ───────────────────────────────────────────
// Spread onto a wrapping div's `style` prop to scope vars to that subtree.

export const AP_VARS: Record<string, string> = {
  "--ap-bg":                    RAW.bg,
  "--ap-panel":                 RAW.panel,
  "--ap-panel-surface":         RAW.panelAlt,
  "--ap-panel-deep":            RAW.panelDeep,
  "--ap-panel-hover":           RAW.panelHover,
  "--ap-panel-disabled":        RAW.panelDisabled,
  "--ap-accent":                RAW.accent,
  "--ap-accent-80":             RAW.accent80,
  "--ap-accent-70":             RAW.accent70,
  "--ap-accent-60":             RAW.accent60,
  "--ap-accent-tint-hi":        RAW.accentTintHi,
  "--ap-accent-tint-mid":       RAW.accentTintMid,
  "--ap-accent-tint-lo":        RAW.accentTintLo,
  "--ap-accent-tint-xs":        RAW.accentTintXs,
  "--ap-border":                RAW.border,
  "--ap-border-subtle":         RAW.borderSubtle,
  "--ap-border-mid":            RAW.borderMid,
  "--ap-border-accent-lo":      RAW.borderAccentLo,
  "--ap-border-accent":         RAW.borderAccent,
  "--ap-border-accent-hi":      RAW.borderAccentHi,
  "--ap-border-accent-bright":  RAW.borderAccentBright,
  "--ap-text-primary":          RAW.textPrimary,
  "--ap-text-muted":            RAW.textMuted,
  "--ap-text-secondary":        RAW.textSecondary,
  "--ap-text-dim":              RAW.textDim,
  "--ap-success":               RAW.success,
  "--ap-success-bg":            RAW.successBg,
  "--ap-success-border":        RAW.successBorder,
  "--ap-success-text":          RAW.successText,
  "--ap-status-avail-text":     RAW.statusAvailText,
  "--ap-status-avail-border":   RAW.statusAvailBorder,
  "--ap-status-avail-bg":       RAW.statusAvailBg,
  "--ap-status-limited-text":   RAW.statusLimitedText,
  "--ap-status-limited-border": RAW.statusLimitedBorder,
  "--ap-status-limited-bg":     RAW.statusLimitedBg,
  "--ap-status-filling-text":   RAW.statusFillingText,
  "--ap-status-filling-border": RAW.statusFillingBorder,
  "--ap-status-filling-bg":     RAW.statusFillingBg,
};

// ─── CSS var reference helper ─────────────────────────────────────────────────
// Use `ap.xxx` in inline styles: style={{ color: ap.textPrimary }}

export const ap = {
  bg:               "var(--ap-bg)",
  panel:            "var(--ap-panel)",
  panelSurface:     "var(--ap-panel-surface)",
  panelDeep:        "var(--ap-panel-deep)",
  panelHover:       "var(--ap-panel-hover)",
  panelDisabled:    "var(--ap-panel-disabled)",
  accent:           "var(--ap-accent)",
  accent80:         "var(--ap-accent-80)",
  accent70:         "var(--ap-accent-70)",
  accent60:         "var(--ap-accent-60)",
  accentTintHi:     "var(--ap-accent-tint-hi)",
  accentTintMid:    "var(--ap-accent-tint-mid)",
  accentTintLo:     "var(--ap-accent-tint-lo)",
  accentTintXs:     "var(--ap-accent-tint-xs)",
  border:           "var(--ap-border)",
  borderSubtle:     "var(--ap-border-subtle)",
  borderMid:        "var(--ap-border-mid)",
  borderAccentLo:   "var(--ap-border-accent-lo)",
  borderAccent:     "var(--ap-border-accent)",
  borderAccentHi:   "var(--ap-border-accent-hi)",
  borderAccentBright: "var(--ap-border-accent-bright)",
  textPrimary:      "var(--ap-text-primary)",
  textMuted:        "var(--ap-text-muted)",
  textSecondary:    "var(--ap-text-secondary)",
  textDim:          "var(--ap-text-dim)",
  success:          "var(--ap-success)",
  successBg:        "var(--ap-success-bg)",
  successBorder:    "var(--ap-success-border)",
  successText:      "var(--ap-success-text)",
  statusAvailText:  "var(--ap-status-avail-text)",
  statusAvailBorder:"var(--ap-status-avail-border)",
  statusAvailBg:    "var(--ap-status-avail-bg)",
  statusLimitedText:  "var(--ap-status-limited-text)",
  statusLimitedBorder:"var(--ap-status-limited-border)",
  statusLimitedBg:    "var(--ap-status-limited-bg)",
  statusFillingText:  "var(--ap-status-filling-text)",
  statusFillingBorder:"var(--ap-status-filling-border)",
  statusFillingBg:    "var(--ap-status-filling-bg)",
} as const;

// ─── Reusable inline-style blocks ─────────────────────────────────────────────

export const apStyles = {
  card:        { background: RAW.panel,        border: `1px solid ${RAW.border}` },
  cardHover:   { background: RAW.panelHover,   border: `1px solid ${RAW.borderMid}` },
  cardSelected:{ background: RAW.accentTintLo, border: `1px solid ${RAW.borderAccentHi}`, boxShadow: `0 0 32px ${RAW.accentTintLo}` },
  btnPrimary:  { background: RAW.accentTintMid, border: `1px solid ${RAW.borderAccentHi}`, color: RAW.accent },
  btnDisabled: { background: "transparent",    border: `1px solid ${RAW.borderSubtle}`,   color: RAW.textDim },
  successBox:  { background: RAW.successBg,    border: `1px solid ${RAW.successBorder}`,  color: RAW.successText },
  shrineCallout: { background: RAW.accentTintXs, border: `1px solid ${RAW.borderAccentLo}` },
  estimateBox: { background: RAW.panelDeep,    border: `1px solid ${RAW.borderSubtle}` },
} as const;
