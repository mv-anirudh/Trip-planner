"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import maplibregl from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import type { StopT, Trip } from "@/lib/schema";

// OpenFreeMap: free OpenStreetMap vector tiles, no key, allowed for sites like this.
const STYLE = "https://tiles.openfreemap.org/styles/liberty";

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export default function MapView({ stops, lines, fit }: { stops: StopT[]; lines: Trip["route"]["lineGeoJSON"]; fit: [[number, number], [number, number]] }) {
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

    // Open on the trip itself, like the preview; a far-away start (Delhi, Kerala) is a zoom-out away.
    map.fitBounds(fit, { padding: { top: 48, bottom: 48, left: 48, right: 104 }, maxZoom: 12, duration: 0 });

    map.on("load", () => {
      map.resize();
      // keep the credits folded into the (i) button; open by default they cover the bottom of a phone-sized map
      el.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
      map.addSource("route", { type: "geojson", data: lines });
      map.addLayer({ id: "route-casing", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#ffffff", "line-width": 8 } });
      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        filter: ["!", ["in", ["get", "mode"], ["literal", ["walk", "boat", "flight"]]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#e2452f", "line-width": 4.5 },
      });
      map.addLayer({
        id: "route-walk",
        type: "line",
        source: "route",
        filter: ["in", ["get", "mode"], ["literal", ["walk", "boat", "flight"]]],
        layout: { "line-cap": "round" },
        paint: { "line-color": "#e2452f", "line-width": 4.5, "line-dasharray": [0.2, 2] },
      });
      // Stop names in English: the map's text renderer can't join Malayalam letters correctly.
      // The list under the map has both.
      map.addSource("stops", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: stops.map((s) => ({ type: "Feature", properties: { name: s.name }, geometry: { type: "Point", coordinates: [s.lon, s.lat] } })),
        },
      });
      map.addLayer({
        id: "stop-labels",
        type: "symbol",
        source: "stops",
        layout: {
          "text-field": ["get", "name"],
          "text-font": ["Noto Sans Bold"],
          "text-size": 13,
          "text-variable-anchor": ["left", "right", "top", "bottom"],
          "text-radial-offset": 1.2,
          "text-justify": "auto",
        },
        paint: { "text-color": "#1d1b18", "text-halo-color": "#ffffff", "text-halo-width": 2 },
      });
    });
    map.on("error", (e) => {
      if ((e as { error?: { status?: number } }).error?.status) setFailed(true);
    });

    // Numbered pins as HTML markers; their names are a map label layer (added on load) so that
    // close stops hide each other's names until you zoom in, instead of piling up.
    stops.forEach((s, i) => {
      const node = document.createElement("div");
      node.innerHTML = `<span class="grid size-[24px] place-items-center rounded-full border-2 border-white bg-[#b3311d] text-xs font-bold text-white shadow" title="${esc(s.name)}">${i + 1}</span>`;
      new maplibregl.Marker({ element: node, anchor: "center" }).setLngLat([s.lon, s.lat]).addTo(map);
    });

    return () => map.remove();
  }, [stops, lines, fit]);

  return (
    <>
      {/* MapLibre's stylesheet makes its container position: relative, which would cancel inset-0
          and leave the map 0 px tall. The wrapper fills the box; the map just fills the wrapper. */}
      <div className="absolute inset-0">
        <div ref={el} className="h-full w-full" aria-label="Interactive route map" />
      </div>
      {failed && (
        <p className="absolute inset-x-3 bottom-3 rounded-2xl bg-paper p-3 text-sm font-semibold" role="alert">
          The live map couldn&apos;t load on this connection. The stops are listed below the map.
        </p>
      )}
    </>
  );
}
