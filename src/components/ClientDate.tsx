import { useHydrated } from "@/hooks/use-hydrated";
import { formatLongDate } from "@/lib/date-format";

/**
 * Renders a long date ("December 18th, 2026") only after hydration; `placeholder` before that.
 * Dates defaulted from `new Date()` differ between the build-time prerender and the visitor's
 * browser, so rendering them during hydration would cause a hydration mismatch (see useHydrated).
 */
export function ClientDate({ date, placeholder = "Select date" }: { date: Date; placeholder?: string }) {
  return <>{useHydrated() ? formatLongDate(date) : placeholder}</>;
}
