const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "long" });

function ordinalSuffix(day: number): string {
  if (day % 100 >= 11 && day % 100 <= 13) return "th";
  return ["th", "st", "nd", "rd"][day % 10] ?? "th";
}

/**
 * "December 18th, 2026" — the same output as date-fns `format(date, "PPP")` (en-US),
 * without bundling date-fns (~95 KiB of source) just for this one format.
 */
export function formatLongDate(date: Date): string {
  const day = date.getDate();
  return `${monthFormatter.format(date)} ${day}${ordinalSuffix(day)}, ${date.getFullYear()}`;
}
