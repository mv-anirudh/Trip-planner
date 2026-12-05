"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { StopT, Trip } from "@/lib/schema";
import { ev } from "@/lib/track";

// MapLibre (and its CSS) download only after the reader taps the map.
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center bg-sky/60 text-sm font-bold text-ink" role="status">
      Loading map…
    </div>
  ),
});

export function RouteMapLive({
  stops,
  lines,
  fit,
  aspect,
  children,
}: {
  stops: StopT[];
  lines: Trip["route"]["lineGeoJSON"];
  fit: [[number, number], [number, number]];
  aspect: string;
  children: ReactNode;
}) {
  const [live, setLive] = useState(false);
  return (
    <div className="grain relative overflow-hidden rounded-[28px] bg-sky shadow-[0_18px_40px_-28px_rgb(29_27_24/0.6)]" style={{ aspectRatio: aspect }}>
      {live ? (
        <MapView stops={stops} lines={lines} fit={fit} />
      ) : (
        <>
          {children}
          <button
            type="button"
            onClick={() => setLive(true)}
            {...ev("Open live map")}
            className="no-print absolute right-3 bottom-3 z-[3] inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-sun shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)] transition-transform active:scale-95"
          >
            <Icon name="map" size={18} /> Open live map
          </button>
        </>
      )}
    </div>
  );
}
