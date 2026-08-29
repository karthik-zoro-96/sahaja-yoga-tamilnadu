"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import type { Center } from "@/lib/data/centers";
import centerCoordsData from "@/lib/data/centers-coords.json";

// Roughly the geographic center of Tamil Nadu.
const TN_CENTER: [number, number] = [10.9, 78.4];
const DEFAULT_ZOOM = 7;

type CoordsMap = Record<string, { lat: number; lng: number } | null>;
const centerCoords = centerCoordsData as CoordsMap;

// A theme-colored teardrop pin as inline SVG (via divIcon), rather than
// Leaflet's default image-based marker icon — sidesteps the well-known
// broken-icon-path issue that shows up when bundling Leaflet with Next.js,
// and lets the pin pick up our CSS custom properties directly.
const pinIcon = L.divIcon({
  className: "centers-map-pin",
  html: `<svg width="26" height="34" viewBox="0 0 26 34" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 0C5.8 0 0 5.8 0 13c0 9.75 13 21 13 21s13-11.25 13-21C26 5.8 20.2 0 13 0z" fill="var(--accent-from)" stroke="var(--background)" stroke-width="1.5"/>
    <circle cx="13" cy="13" r="5" fill="var(--background)"/>
  </svg>`,
  iconSize: [26, 34],
  iconAnchor: [13, 34],
  popupAnchor: [0, -30],
});

// Theme-colored cluster bubble, sized in three steps by how many centers it
// groups — replaces markercluster's default yellow/orange/red icon set so
// it reads as part of the same palette as the individual pins.
function createClusterIcon(cluster: { getChildCount: () => number }) {
  const count = cluster.getChildCount();
  const size = count < 10 ? 34 : count < 25 ? 42 : 50;
  return L.divIcon({
    html: `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border-radius:9999px;background:var(--accent-from);color:var(--background);border:2px solid var(--background);font-family:var(--font-sans);font-weight:600;font-size:${count < 10 ? 13 : 14}px;box-shadow:0 2px 8px -2px rgba(30,20,10,0.35);">${count}</div>`,
    className: "centers-map-cluster",
    iconSize: [size, size],
  });
}

type Props = {
  centers: Center[];
  selectedSlNo: number | null;
};

// Re-frames the map to fit whatever the region filter currently narrows the
// list down to. Skips the very first run so the initial load keeps the
// tuned default view (TN_CENTER/DEFAULT_ZOOM) instead of immediately
// refitting to all 42 points.
function FitToVisible({ centers }: { centers: Center[] }) {
  const map = useMap();
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const points = centers
      .map((c) => centerCoords[String(c.slNo)])
      .filter((p): p is { lat: number; lng: number } => !!p);
    if (points.length === 0) return;

    if (points.length === 1) {
      map.flyTo([points[0].lat, points[0].lng], 12, { duration: 0.8 });
      return;
    }

    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
    map.flyToBounds(bounds, { padding: [30, 30], duration: 0.8 });
  }, [centers, map]);

  return null;
}

// Lives inside <MapContainer> (react-leaflet's map instance is only
// reachable via useMap() from a descendant) — reveals whichever center the
// list on the left was clicked for. zoomToShowLayer is markercluster's own
// primitive for this: it zooms/pans/spiderfies as needed to un-hide a
// clustered marker, then runs the callback once it's actually on screen —
// a plain map.flyTo() would land on the spot but leave the marker hidden
// inside its cluster bubble.
function RevealSelected({
  selectedSlNo,
  markerRefs,
  clusterGroupRef,
}: {
  selectedSlNo: number | null;
  markerRefs: React.RefObject<Map<number, L.Marker>>;
  clusterGroupRef: React.RefObject<L.MarkerClusterGroup | null>;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedSlNo == null) return;
    const marker = markerRefs.current.get(selectedSlNo);
    const clusterGroup = clusterGroupRef.current;
    if (!marker || !clusterGroup) return;

    // zoomToShowLayer registers its own moveend/animationend listeners and
    // doesn't cancel them if called again before they fire. Clicking a
    // second list item while the first one's zoom/pan was still in flight
    // left those stale listeners to run against a torn-down popup, crashing
    // inside Leaflet's _adjustPan with a null map reference. map.stop()
    // settles any in-progress animation immediately so each reveal starts
    // from a clean state, and the cancelled flag stops this callback from
    // acting if an even newer selection arrives before it resolves.
    let cancelled = false;
    map.stop();
    clusterGroup.zoomToShowLayer(marker, () => {
      if (cancelled) return;
      marker.openPopup();
    });

    return () => {
      cancelled = true;
    };
  }, [selectedSlNo, map, markerRefs, clusterGroupRef]);

  return null;
}

export default function CentersMapInner({ centers, selectedSlNo }: Props) {
  const markerRefs = useRef<Map<number, L.Marker>>(new Map());
  const clusterGroupRef = useRef<L.MarkerClusterGroup | null>(null);

  return (
    <MapContainer
      center={TN_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <FitToVisible centers={centers} />
      <RevealSelected
        selectedSlNo={selectedSlNo}
        markerRefs={markerRefs}
        clusterGroupRef={clusterGroupRef}
      />
      <MarkerClusterGroup
        ref={clusterGroupRef}
        chunkedLoading
        iconCreateFunction={createClusterIcon}
        maxClusterRadius={50}
        spiderfyOnMaxZoom
      >
        {centers.map((center) => {
          const point = centerCoords[String(center.slNo)];
          if (!point) return null;
          return (
            <Marker
              key={center.slNo}
              position={[point.lat, point.lng]}
              icon={pinIcon}
              ref={(marker) => {
                if (marker) markerRefs.current.set(center.slNo, marker);
                else markerRefs.current.delete(center.slNo);
              }}
            >
              <Popup>
                <span className="font-medium">{center.city}</span>
              </Popup>
            </Marker>
          );
        })}
      </MarkerClusterGroup>
    </MapContainer>
  );
}
