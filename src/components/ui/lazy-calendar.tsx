import { lazy, Suspense } from "react";
import type { CalendarProps } from "@/components/ui/calendar";

/**
 * Code-split wrapper around the shadcn <Calendar>.
 *
 * react-day-picker (+ the date-fns pieces it pulls in) is ~200 KiB of source,
 * but a calendar is only ever shown inside a date-picker popover after a click.
 * Loading it on demand keeps it out of the initial bundle on every page.
 */
const CalendarImpl = lazy(() => import("@/components/ui/calendar").then((m) => ({ default: m.Calendar })));

/** Start downloading the calendar chunk early, e.g. on hover/focus of the trigger. */
export const preloadCalendar = () => {
  void import("@/components/ui/calendar");
};

export function Calendar(props: CalendarProps) {
  return (
    <Suspense
      fallback={<div className="h-[298px] w-[252px] animate-pulse rounded-md bg-muted/40" aria-busy="true" />}
    >
      <CalendarImpl {...props} />
    </Suspense>
  );
}
