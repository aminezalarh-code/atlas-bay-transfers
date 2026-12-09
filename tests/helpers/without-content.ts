import { ROUTE_CONTENT } from "@/content/routes";

/**
 * Every route now has hand-written copy (2026-12-09), so no route is left on the generic template.
 * Tests of the "template pages stay out of search" rule remove one route's copy for the duration of `fn`.
 */
export function withoutContent<T>(routeId: string, fn: () => T): T {
  const saved = ROUTE_CONTENT[routeId];
  delete ROUTE_CONTENT[routeId];
  try {
    return fn();
  } finally {
    if (saved) ROUTE_CONTENT[routeId] = saved;
  }
}
