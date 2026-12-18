import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * `false` on the server and during hydration, `true` afterwards (and on client-only renders).
 *
 * Use it to gate output that depends on the visitor's clock/locale. Pages are prerendered at
 * build time, so e.g. "today's date" in the HTML is the *build* date; rendering the real date
 * during hydration mismatches, and React 18 then throws away the whole server-rendered page
 * and re-renders it from scratch (slow LCP, wasted main-thread time).
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
