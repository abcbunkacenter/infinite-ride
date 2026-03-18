/**
 * Air Passage — Pure Formatters & Utilities
 *
 * All stateless helper functions for the feature.
 * No imports from the rest of the feature — safe to import anywhere.
 */

// ─── Currency ─────────────────────────────────────────────────────────────────

/**
 * Format a USD integer as a dollar price string.
 * @example formatUsd(19800) // "$19,800"
 */
export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

/**
 * Format a JPY integer as a yen price string.
 * @example formatJPY(148000) // "¥148,000"
 */
export function formatJPY(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}

// ─── Savings ─────────────────────────────────────────────────────────────────

/**
 * Calculate the member discount as a formatted percentage string.
 * @example formatSavings(19800, 34200) // "42%"
 */
export function formatSavings(memberPrice: number, retailRef: number): string {
  if (retailRef <= 0) return "—";
  const pct = Math.round((1 - memberPrice / retailRef) * 100);
  return `${pct}%`;
}

// ─── Date / Time ──────────────────────────────────────────────────────────────

/**
 * Format a departure window from two ISO datetime strings into a compact display.
 * @example formatDateRange("2026-03-22T08:00:00+09:00", "2026-03-22T11:00:00+09:00")
 *          // "Mar 22, 08:00 – 11:00"
 */
export function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);

  const date = s.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const t1   = s.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  const t2   = e.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });

  return `${date}, ${t1} – ${t2}`;
}

/**
 * Extract the date portion ("YYYY-MM-DD") from an ISO datetime string.
 * Used for date-prefix filter matching.
 */
export function extractDate(isoDatetime: string): string {
  return isoDatetime.slice(0, 10);
}

// ─── Duration ─────────────────────────────────────────────────────────────────

/**
 * Parse a compact duration string to total minutes.
 * @example parseDurationToMinutes("1h 55m") // 115
 */
export function parseDurationToMinutes(duration: string): number {
  const match = duration.match(/(\d+)h\s*(\d+)m/);
  if (!match) return 0;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

// ─── Reference IDs ───────────────────────────────────────────────────────────

/**
 * Generate a short, readable mock reference ID (unambiguous character set).
 * @example generateMockRef("ELI") // "ELI-A3F9"
 */
export function generateMockRef(prefix: string): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rand  = Array.from({ length: 4 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
  return `${prefix}-${rand}`;
}
