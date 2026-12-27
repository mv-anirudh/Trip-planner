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

/**
 * Umami is told to ignore the ?query, because the budget planner writes to it on every tap. This puts
 * back only the utm_ tags the visitor arrived with, on the page they landed on, so links from a reel or
 * an auto-DM show up in Umami's UTM report. Runs in <head>, before the planner can change the address.
 */
export const KEEP_UTM_SCRIPT = `(function(){var q=new URLSearchParams();new URLSearchParams(location.search).forEach(function(v,k){if(k.indexOf("utm_")===0)q.append(k,v)});var u=q.toString(),l=location.origin+location.pathname;window.kkKeepUtm=function(t,p){return u&&p&&p.url===l?Object.assign({},p,{url:l+"?"+u}):p}})()`;
