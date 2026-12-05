/**
 * Umami analytics helpers. The script loads only on the production site (see app/layout.tsx);
 * everywhere else these attributes and calls do nothing.
 */

type Props = Record<string, string | number | undefined>;

/** Attributes that make Umami count a click on this element, e.g. <a {...ev("Watch reel", { trip })}>. */
export function ev(name: string, props: Props = {}) {
  const attrs: Record<string, string> = { "data-umami-event": name };
  for (const [k, v] of Object.entries(props)) if (v !== undefined) attrs[`data-umami-event-${k}`] = String(v);
  return attrs;
}

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string | number>) => void };
  }
}

/** Count an action that isn't a plain click, such as a switch in the budget planner. */
export function track(name: string, props: Record<string, string | number> = {}) {
  try {
    window.umami?.track(name, props);
  } catch {
    /* analytics must never break the page */
  }
}
