"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import maplibregl from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import type { StopT, Trip } from "@/lib/schema";

// OpenFreeMap: free OpenStreetMap vector tiles, no key, allowed for sites like this.
const STYLE = "https://tiles.openfreemap.org/styles/liberty";

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export default function MapView({ stops, lines }: { stops: StopT[]; lines: Trip["route"]["lineGeoJSON"] }) {
  const el = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!el.current) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: el.current,
        style: STYLE,
        attributionControl: { compact: true },
        cooperativeGestures: true, // one finger scrolls the page, two fingers move the map
      });
    } catch {
      queueMicrotask(() => setFailed(true)); // e.g. WebGL turned off
      return;
    }
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    const bounds = new maplibregl.LngLatBounds();
    for (const f of lines.features) for (const c of f.geometry.coordinates) bounds.extend(c as [number, number]);
    for (const s of stops) bounds.extend([s.lon, s.lat]);
    map.fitBounds(bounds, { padding: 44, duration: 0 });

    map.on("load", () => {
      map.addSource("route", { type: "geojson", data: lines });
      map.addLayer({ id: "route-casing", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#ffffff", "line-width": 8 } });
      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        filter: ["!=", ["get", "mode"], "walk"],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#e2452f", "line-width": 4.5 },
      });
      map.addLayer({
        id: "route-walk",
        type: "line",
        source: "route",
        filter: ["==", ["get", "mode"], "walk"],
        layout: { "line-cap": "round" },
        paint: { "line-color": "#e2452f", "line-width": 4.5, "line-dasharray": [0.2, 2] },
      });
    });
    map.on("error", (e) => {
      if ((e as { error?: { status?: number } }).error?.status) setFailed(true);
    });

    stops.forEach((s, i) => {
      const node = document.createElement("div");
      node.className = "flex items-center gap-1.5";
      node.innerHTML = `<span class="grid size-[24px] place-items-center rounded-full border-2 border-white bg-[#b3311d] text-xs font-bold text-white shadow">${i + 1}</span><span class="rounded-full bg-white/95 px-2 py-0.5 text-[12px] font-bold leading-tight shadow whitespace-nowrap"><span lang="ml">${esc(s.nameMl)}</span> <span class="text-[10px] uppercase text-[#4d463b]">${esc(s.name)}</span></span>`;
      new maplibregl.Marker({ element: node, anchor: "left", offset: [-12, 0] }).setLngLat([s.lon, s.lat]).addTo(map);
    });

    return () => map.remove();
  }, [stops, lines]);

  return (
    <>
      <div ref={el} className="absolute inset-0" aria-label="Interactive route map" />
      {failed && (
        <p className="absolute inset-x-3 bottom-3 rounded-2xl bg-paper p-3 text-sm font-semibold" role="alert">
          The live map couldn&apos;t load on this connection. The stops are listed below the map.
        </p>
      )}
    </>
  );
}
