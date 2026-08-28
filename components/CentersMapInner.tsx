"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { centers } from "@/lib/data/centers";
import centerCoordsData from "@/lib/data/centers-coords.json";

// Roughly the geographic center of Tamil Nadu.
const TN_CENTER: [number, number] = [10.9, 78.4];
const DEFAULT_ZOOM = 7;
const SELECTED_ZOOM = 12;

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

type Props = {
  selectedSlNo: number | null;
};

// Lives inside <MapContainer> (react-leaflet's map instance is only
// reachable via useMap() from a descendant) — flies to and opens the
// popup for whichever center the list on the left was clicked for.
function FlyToSelected({
  selectedSlNo,
  markerRefs,
}: {
  selectedSlNo: number | null;
  markerRefs: React.RefObject<Map<number, L.Marker>>;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedSlNo == null) return;
    const point = centerCoords[String(selectedSlNo)];
    if (!point) return;
    map.flyTo([point.lat, point.lng], SELECTED_ZOOM, { duration: 0.8 });
    const marker = markerRefs.current.get(selectedSlNo);
    marker?.openPopup();
  }, [selectedSlNo, map, markerRefs]);

  return null;
}

export default function CentersMapInner({ selectedSlNo }: Props) {
  const markerRefs = useRef<Map<number, L.Marker>>(new Map());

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
      <FlyToSelected selectedSlNo={selectedSlNo} markerRefs={markerRefs} />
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
    </MapContainer>
  );
}
