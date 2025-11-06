import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Restaurant {
  id: string;
  name: string;
  lat: number;
  lng: number;
  mosqueName: string;
}

interface MapViewProps {
  restaurants: Restaurant[];
  center?: [number, number];
  zoom?: number;
  onMarkerClick?: (id: string) => void;
}

export default function MapView({
  restaurants,
  center = [40.7128, -74.0060],
  zoom = 12,
  onMarkerClick,
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(center, zoom);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const greenIcon = L.divIcon({
      className: "custom-marker",
      html: `<div style="background-color: #22c55e; width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"><div style="transform: rotate(45deg); width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px;">📍</div></div>`,
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -42],
    });

    restaurants.forEach((restaurant) => {
      const marker = L.marker([restaurant.lat, restaurant.lng], { icon: greenIcon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: Inter, sans-serif;">
            <strong style="font-size: 14px;">${restaurant.name}</strong><br/>
            <span style="font-size: 12px; color: #22c55e;">✓ Verified by ${restaurant.mosqueName}</span>
          </div>
        `);

      if (onMarkerClick) {
        marker.on("click", () => onMarkerClick(restaurant.id));
      }
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [restaurants, center, zoom, onMarkerClick]);

  return <div ref={mapRef} className="w-full h-full rounded-lg" data-testid="map-leaflet" />;
}
