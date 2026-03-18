/**
 * Air Passage — Shibui Design Token System
 *
 * All color decisions for the Air Passage feature live here.
 * Tokens are injected as CSS custom properties via AP_VARS on the
 * root div in AirPassageRoom. Components reference them through
 * the `ap` helper object in inline style props.
 *
 * Palette philosophy: shibui (渋い) — understated, aged, restrained.
 * No bright whites. No vivid gold. Warmth through absence.
 *
 * To retheme: edit RAW values only. Everything else updates automatically.
 */

// ─── Raw token values ─────────────────────────────────────────────────────────

const RAW = {
  // Surfaces
  bg:              "#111313",   // near-black charcoal — page background
  panel:           "#1C1D1D",   // deep graphite — cards, elevated surfaces
  panelSurface:    "#191A1A",   // slightly lighter — panel variant (form panels)
  panelDeep:       "#141515",   // deepest — inputs, inset surfaces
  panelHover:      "#212222",   // hover state — card hover background
  panelDisabled:   "#181919",   // disabled — unavailable card

  // Accent — muted antique gold (aged, not polished)
  accent:          "#B89761",
  accent80:        "rgba(184,151,97,0.80)",
  accent70:        "rgba(184,151,97,0.70)",
  accent60:        "rgba(184,151,97,0.60)",
  accentTintHi:    "rgba(184,151,97,0.22)",   // strong tint — hover bg
  accentTintMid:   "rgba(184,151,97,0.15)",   // button fill
  accentTintLo:    "rgba(184,151,97,0.08)",   // selected card, callout bg
  accentTintXs:    "rgba(184,151,97,0.04)",   // barely visible

  // Borders — soft smoke gray (warm, not blue-grey)
  border:             "rgba(148,140,132,0.14)",  // standard card border
  borderSubtle:       "rgba(148,140,132,0.07)",  // dividers, very light
  borderMid:          "rgba(148,140,132,0.22)",  // hover borders
  borderAccentLo:     "rgba(184,151,97,0.18)",   // accent-tinted, faint
  borderAccent:       "rgba(184,151,97,0.40)",   // standard accent border
  borderAccentHi:     "rgba(184,151,97,0.60)",   // selected/active
  borderAccentBright: "rgba(184,151,97,0.78)",   // hover on active

  // Text — warm ivory to stone
  textPrimary:   "#EDE8DF",                     // warm ivory
  textMuted:     "#C4BAB0",                     // mid warm
  textSecondary: "#9A9089",                     // stone gray
  textDim:       "rgba(154,144,137,0.52)",      // very quiet — footnotes

  // Success — subdued jade (not emerald — aged celadon)
  success:       "#3E7A61",
  successBg:     "rgba(62,122,97,0.08)",
  successBorder: "rgba(62,122,97,0.28)",
  successText:   "#7AB5A0",

  // Status pills
  statusAvailableText:   "#7AB5A0",
  statusAvailableBorder: "rgba(62,122,97,0.30)",
  statusAvailableBg:     "rgba(62,122,97,0.07)",
  statusLimitedText:     "#C4A96A",
  statusLimitedBorder:   "rgba(196,169,106,0.30)",
  statusLimitedBg:       "rgba(196,169,106,0.07)",
  statusFillingText:     "#B07070",
  statusFillingBorder:   "rgba(176,112,112,0.30)",
  statusFillingBg:       "rgba(176,112,112,0.07)",
} as const;

// ─── CSS custom property injection object ─────────────────────────────────────
// Spread onto a wrapping div's `style` prop to scope all tokens to that subtree.

export const AP_VARS: Record<string, string> = {
  "--ap-bg":                RAW.bg,
  "--ap-panel":             RAW.panel,
  "--ap-panel-surface":     RAW.panelSurface,
  "--ap-panel-deep":        RAW.panelDeep,
  "--ap-panel-hover":       RAW.panelHover,
  "--ap-panel-disabled":    RAW.panelDisabled,

  "--ap-accent":            RAW.accent,
  "--ap-accent-80":         RAW.accent80,
  "--ap-accent-70":         RAW.accent70,
  "--ap-accent-60":         RAW.accent60,
  "--ap-accent-tint-hi":    RAW.accentTintHi,
  "--ap-accent-tint-mid":   RAW.accentTintMid,
  "--ap-accent-tint-lo":    RAW.accentTintLo,
  "--ap-accent-tint-xs":    RAW.accentTintXs,

  "--ap-border":            RAW.border,
  "--ap-border-subtle":     RAW.borderSubtle,
  "--ap-border-mid":        RAW.borderMid,
  "--ap-border-accent-lo":  RAW.borderAccentLo,
  "--ap-border-accent":     RAW.borderAccent,
  "--ap-border-accent-hi":  RAW.borderAccentHi,
  "--ap-border-accent-bright": RAW.borderAccentBright,

  "--ap-text-primary":      RAW.textPrimary,
  "--ap-text-muted":        RAW.textMuted,
  "--ap-text-secondary":    RAW.textSecondary,
  "--ap-text-dim":          RAW.textDim,

  "--ap-success":           RAW.success,
  "--ap-success-bg":        RAW.successBg,
  "--ap-success-border":    RAW.successBorder,
  "--ap-success-text":      RAW.successText,

  "--ap-status-avail-text":     RAW.statusAvailableText,
  "--ap-status-avail-border":   RAW.statusAvailableBorder,
  "--ap-status-avail-bg":       RAW.statusAvailableBg,
  "--ap-status-limited-text":   RAW.statusLimitedText,
  "--ap-status-limited-border": RAW.statusLimitedBorder,
  "--ap-status-limited-bg":     RAW.statusLimitedBg,
  "--ap-status-filling-text":   RAW.statusFillingText,
  "--ap-status-filling-border": RAW.statusFillingBorder,
  "--ap-status-filling-bg":     RAW.statusFillingBg,
};

// ─── Component reference helper ───────────────────────────────────────────────
// Use `ap.xxx` in inline style props across Air Passage components.

export const ap = {
  bg:              "var(--ap-bg)",
  panel:           "var(--ap-panel)",
  panelSurface:    "var(--ap-panel-surface)",
  panelDeep:       "var(--ap-panel-deep)",
  panelHover:      "var(--ap-panel-hover)",
  panelDisabled:   "var(--ap-panel-disabled)",

  accent:          "var(--ap-accent)",
  accent80:        "var(--ap-accent-80)",
  accent70:        "var(--ap-accent-70)",
  accent60:        "var(--ap-accent-60)",
  accentTintHi:    "var(--ap-accent-tint-hi)",
  accentTintMid:   "var(--ap-accent-tint-mid)",
  accentTintLo:    "var(--ap-accent-tint-lo)",
  accentTintXs:    "var(--ap-accent-tint-xs)",

  border:          "var(--ap-border)",
  borderSubtle:    "var(--ap-border-subtle)",
  borderMid:       "var(--ap-border-mid)",
  borderAccentLo:  "var(--ap-border-accent-lo)",
  borderAccent:    "var(--ap-border-accent)",
  borderAccentHi:  "var(--ap-border-accent-hi)",
  borderAccentBright: "var(--ap-border-accent-bright)",

  textPrimary:     "var(--ap-text-primary)",
  textMuted:       "var(--ap-text-muted)",
  textSecondary:   "var(--ap-text-secondary)",
  textDim:         "var(--ap-text-dim)",

  success:         "var(--ap-success)",
  successBg:       "var(--ap-success-bg)",
  successBorder:   "var(--ap-success-border)",
  successText:     "var(--ap-success-text)",

  statusAvailText:   "var(--ap-status-avail-text)",
  statusAvailBorder: "var(--ap-status-avail-border)",
  statusAvailBg:     "var(--ap-status-avail-bg)",
  statusLimitedText:   "var(--ap-status-limited-text)",
  statusLimitedBorder: "var(--ap-status-limited-border)",
  statusLimitedBg:     "var(--ap-status-limited-bg)",
  statusFillingText:   "var(--ap-status-filling-text)",
  statusFillingBorder: "var(--ap-status-filling-border)",
  statusFillingBg:     "var(--ap-status-filling-bg)",
} as const;

// ─── Reusable inline-style blocks ─────────────────────────────────────────────

export const apStyles = {
  card: {
    background: ap.panel,
    border: `1px solid ${ap.border}`,
  },
  cardHover: {
    background: ap.panelHover,
    border: `1px solid ${ap.borderMid}`,
  },
  cardSelected: {
    background: ap.accentTintLo,
    border: `1px solid ${ap.borderAccentHi}`,
    boxShadow: `0 0 32px ${ap.accentTintLo}`,
  },
  input: {
    background: ap.panelDeep,
    border: `1px solid ${ap.border}`,
    color: ap.textMuted,
  },
  pillActive: {
    border: `1px solid ${ap.borderAccentHi}`,
    color: ap.accent,
    background: ap.accentTintLo,
  },
  pillInactive: {
    border: `1px solid ${ap.border}`,
    color: ap.textSecondary,
  },
  btnPrimary: {
    background: ap.accentTintMid,
    border: `1px solid ${ap.borderAccentHi}`,
    color: ap.accent,
  },
  btnDisabled: {
    background: "transparent",
    border: `1px solid ${ap.borderSubtle}`,
    color: ap.textDim,
  },
  successBox: {
    background: ap.successBg,
    border: `1px solid ${ap.successBorder}`,
    color: ap.successText,
  },
  shrineCallout: {
    background: ap.accentTintXs,
    border: `1px solid ${ap.borderAccentLo}`,
  },
  estimateBox: {
    background: ap.panelDeep,
    border: `1px solid ${ap.borderSubtle}`,
  },
} as const;
