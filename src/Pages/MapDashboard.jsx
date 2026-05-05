import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function MapTracking({TrackingId}) {
  const mapRef = useRef(null);      // DOM node
  const leafletMapRef = useRef(null); // Leaflet instance

  useEffect(() => {
    // Prevent double-init (StrictMode / re-render)
    if (leafletMapRef.current) return;

    const map = L.map(mapRef.current).setView([38.5, -121.5], 8);
    leafletMapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const origin = [37.7749, -122.4194];
    const truck = [38.0, -121.8];
    const dest = [38.5816, -121.4944];

    L.marker(origin).addTo(map).bindPopup("Origin");
    L.marker(dest).addTo(map).bindPopup("Destination");
    L.marker(truck).addTo(map).bindPopup("Truck #402 — In Transit");

    L.polyline([origin, truck, dest], { color: "blue", dashArray: "8 8" }).addTo(map);

    // Cleanup (important for StrictMode + unmounts)
    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Tracking ID: {TrackingId} </h2>
      <div ref={mapRef} style={{ height: 500, width: "100%", borderRadius: 12 }} />
    </div>
  );
}