/**
 * Air Passage — Pure Formatters & Utilities
 *
 * All stateless helper functions used across the feature.
 * No imports from the rest of the feature — safe to import anywhere.
 */

// ─── Duration ─────────────────────────────────────────────────────────────────

/**
 * Parse a human-readable duration string to total minutes.
 * @example parseDurationToMinutes("1h 55m") // 115
 * @example parseDurationToMinutes("0h 45m") // 45
 */
export function parseDurationToMinutes(duration: string): number {
  const match = duration.match(/(\d+)h\s*(\d+)m/);
  if (!match) return 0;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

/**
 * Format total minutes back to a compact duration string.
 * @example formatMinutesToDuration(115) // "1h 55m"
 */
export function formatMinutesToDuration(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${m}m`;
}

// ─── Currency ─────────────────────────────────────────────────────────────────

/**
 * Format a JPY integer as a yen price string with locale separators.
 * @example formatJPY(148000) // "¥148,000"
 */
export function formatJPY(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}

/**
 * Format a JPY price with a compact "from" prefix, bilingual.
 * @example formatJPYFrom(25000, "ja") // "¥25,000〜（目安）"
 * @example formatJPYFrom(25000, "en") // "Estimate from ¥25,000"
 */
export function formatJPYFrom(amount: number, lang: "en" | "ja"): string {
  const formatted = formatJPY(amount);
  return lang === "ja"
    ? `${formatted}〜（目安）`
    : `Estimate from ${formatted}`;
}

// ─── Seat count ───────────────────────────────────────────────────────────────

/**
 * Format available vs total seats as "N / M".
 * @example formatSeatCount(4, 6) // "4 / 6"
 */
export function formatSeatCount(available: number, total: number): string {
  return `${available} / ${total}`;
}

// ─── Reference IDs ───────────────────────────────────────────────────────────

/**
 * Generate a short, readable mock reference ID.
 * Uses an unambiguous character set (no 0/O/I/1 confusion).
 * @example generateMockRef("ELI") // "ELI-A3F9"
 * @example generateMockRef("LMD") // "LMD-K7R2"
 */
export function generateMockRef(prefix: string): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rand = Array.from({ length: 4 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
  return `${prefix}-${rand}`;
}

// ─── IATA ─────────────────────────────────────────────────────────────────────

/**
 * Check if a string is a valid 3-letter IATA airport code.
 * @example isValidIATA("HND") // true
 * @example isValidIATA("haneda") // false
 */
export function isValidIATA(code: string): boolean {
  return /^[A-Z]{3}$/.test(code);
}
