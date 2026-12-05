"use client";

import { useEffect } from "react";

/**
 * Arriving from a trip page's "All trips" link (/#trips, opened without Next's own scroll),
 * the home page starts at the top and glides down to the trips, so it reads as one move.
 * A full page load of /#trips has already jumped there, so this does nothing.
 */
export function TripsArrival() {
  useEffect(() => {
    if (window.location.hash !== "#trips") return;
    const target = document.getElementById("trips");
    if (!target || window.scrollY > 40) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // let the hero settle in first, then move
    const t = window.setTimeout(() => target.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }), still ? 0 : 350);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
