"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Circle, Marker, Popup, Polygon } from "react-leaflet";
import L from "leaflet";
import 'leaflet/dist/leaflet.css';

// Fix Leaflet's default icon path issues in Next.js
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function MapComponent() {
  const hqPosition: [number, number] = [51.505, -0.09];
  const branchPosition: [number, number] = [51.51, -0.1];
  
  // Polygon coordinates for a custom geofence
  const polygonBounds: [number, number][] = [
    [51.509, -0.08],
    [51.503, -0.06],
    [51.51, -0.047]
  ];

  return (
    <div className="w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-white/10 relative z-0">
      <MapContainer 
        center={hqPosition} 
        zoom={13} 
        scrollWheelZoom={false} 
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {/* Office HQ Geofence (Circle) */}
        <Circle center={hqPosition} radius={500} pathOptions={{ color: '#3B82F6', fillColor: '#3B82F6', fillOpacity: 0.2 }}>
          <Popup>London HQ Geofence (500m)</Popup>
        </Circle>

        {/* Custom Polygon Geofence */}
        <Polygon pathOptions={{ color: '#14B8A6', fillColor: '#14B8A6', fillOpacity: 0.2 }} positions={polygonBounds}>
          <Popup>Custom Industrial Sector Zone</Popup>
        </Polygon>

        {/* Regular Employee Marker */}
        <Marker position={hqPosition} icon={icon}>
          <Popup>
            <div className="text-black font-semibold">David Kim</div>
            <div className="text-gray-500 text-xs">Checked IN</div>
          </Popup>
        </Marker>

        {/* Spoofed Location Marker (Highlighted Red) - For aesthetic demo, we just use a regular marker with red popup text here, normally uses custom DivIcon */}
        <Marker position={[51.52, -0.12]} icon={icon}>
          <Popup>
            <div className="text-red-500 font-bold">⚠️ Sarah Miller</div>
            <div className="text-gray-700 text-xs">Flagged: GPS Spoof Detected</div>
          </Popup>
        </Marker>

      </MapContainer>
    </div>
  );
}
