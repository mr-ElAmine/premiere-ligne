"use client";

import { useEffect, useState } from "react";
import Map, { Source, Layer } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";

/* ── Zone definitions ── */
const ZONE_MAP: Record<string, "A" | "B" | "C"> = {
  "75": "A",
  "92": "B",
  "93": "B",
  "94": "B",
  "95": "B",
  "77": "C",
  "78": "C",
  "91": "C",
};

const ZONE_STYLES: Record<string, { fill: string; border: string }> = {
  A: { fill: "rgba(220,38,38,0.25)", border: "rgba(220,38,38,0.9)" },
  B: { fill: "rgba(59,130,246,0.20)", border: "rgba(59,130,246,0.75)" },
  C: { fill: "rgba(16,185,129,0.18)", border: "rgba(16,185,129,0.7)" },
};

/* ── City markers ── */
const CITIES: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Paris" },
      geometry: { type: "Point", coordinates: [2.3522, 48.8566] },
    },
    {
      type: "Feature",
      properties: { name: "Versailles" },
      geometry: { type: "Point", coordinates: [2.13, 48.805] },
    },
    {
      type: "Feature",
      properties: { name: "Boulogne-Billancourt" },
      geometry: { type: "Point", coordinates: [2.24, 48.84] },
    },
    {
      type: "Feature",
      properties: { name: "Saint-Denis" },
      geometry: { type: "Point", coordinates: [2.36, 48.936] },
    },
    {
      type: "Feature",
      properties: { name: "Créteil" },
      geometry: { type: "Point", coordinates: [2.46, 48.78] },
    },
    {
      type: "Feature",
      properties: { name: "Nanterre" },
      geometry: { type: "Point", coordinates: [2.2, 48.892] },
    },
    {
      type: "Feature",
      properties: { name: "Bobigny" },
      geometry: { type: "Point", coordinates: [2.43, 48.903] },
    },
    {
      type: "Feature",
      properties: { name: "Cergy" },
      geometry: { type: "Point", coordinates: [2.08, 49.04] },
    },
    {
      type: "Feature",
      properties: { name: "Melun" },
      geometry: { type: "Point", coordinates: [2.66, 48.54] },
    },
    {
      type: "Feature",
      properties: { name: "Évry" },
      geometry: { type: "Point", coordinates: [2.43, 48.63] },
    },
    {
      type: "Feature",
      properties: { name: "Meaux" },
      geometry: { type: "Point", coordinates: [2.88, 48.96] },
    },
    {
      type: "Feature",
      properties: { name: "Poissy" },
      geometry: { type: "Point", coordinates: [2.04, 48.928] },
    },
  ],
};

const IDF_BOUNDS: mapboxgl.LngLatBoundsLike = [1.45, 48.1, 3.55, 49.3];

export default function ZoneMap() {
  const [deptData, setDeptData] = useState<GeoJSON.FeatureCollection | null>(
    null,
  );

  useEffect(() => {
    fetch("/data/idf-departments.json")
      .then((r) => r.json())
      .then((data: GeoJSON.FeatureCollection) => {
        const enriched: GeoJSON.FeatureCollection = {
          type: "FeatureCollection",
          features: data.features.map((f) => ({
            ...f,
            properties: {
              ...f.properties,
              zone: ZONE_MAP[f.properties!.code as string],
              fillColor:
                ZONE_STYLES[ZONE_MAP[f.properties!.code as string]].fill,
              borderColor:
                ZONE_STYLES[ZONE_MAP[f.properties!.code as string]].border,
            },
          })),
        };
        setDeptData(enriched);
      });
  }, []);

  return (
    <div className="relative w-full h-[500px]  sm:h-[600px] lg:h-[860px]">
      <Map
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        initialViewState={{
          bounds: IDF_BOUNDS,
          fitBoundsOptions: { padding: 40 },
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        interactive={false}
        dragPan={false}
        scrollZoom={false}
        doubleClickZoom={false}
        touchZoomRotate={false}
        keyboard={false}
        boxZoom={false}
        dragRotate={false}
        pitch={0}
      >
        {deptData && (
          <Source id="depts" type="geojson" data={deptData}>
            <Layer
              id="dept-fill"
              type="fill"
              paint={{
                "fill-color": ["get", "fillColor"],
                "fill-opacity": 0.35,
              }}
            />
            <Layer
              id="dept-border"
              type="line"
              paint={{
                "line-color": ["get", "borderColor"],
                "line-width": 2,
                "line-opacity": 0.9,
              }}
            />
          </Source>
        )}

        {/* City markers */}
        <Source id="cities" type="geojson" data={CITIES}>
          <Layer
            id="city-dot"
            type="circle"
            paint={{
              "circle-radius": 3,
              "circle-color": "#ffffff",
              "circle-stroke-width": 1,
              "circle-stroke-color": "#78716C",
            }}
          />
          <Layer
            id="city-label"
            type="symbol"
            layout={{
              "text-field": ["get", "name"],
              "text-size": 10,
              "text-font": ["DIN Pro Medium", "Arial Unicode MS Regular"],
              "text-offset": [0, 1.2],
              "text-anchor": "top",
              "text-allow-overlap": false,
            }}
            paint={{
              "text-color": "rgba(255,255,255,0.6)",
              "text-halo-color": "#1C1917",
              "text-halo-width": 1,
            }}
          />
        </Source>
      </Map>

      {/* Gradient fade at top and bottom edges */}
      <div
        className="absolute inset-x-0 top-0 h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-surface) 0%, var(--color-surface) 15%, rgba(28,25,23,0.7) 40%, rgba(28,25,23,0.2) 70%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, var(--color-surface) 0%, var(--color-surface) 20%, rgba(28,25,23,0.5) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}
