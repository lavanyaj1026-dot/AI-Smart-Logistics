import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { AlertTriangle, Fuel, HeartPulse, ShieldAlert, ThumbsUp, Radio } from 'lucide-react';

// Fix Leaflet default icon URLs in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom Icon Creators
const createCustomIcon = (color, symbol) => L.divIcon({
  className: 'custom-leaflet-marker',
  html: `<div style="background-color: ${color}; width: 28px; height: 28px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 12px ${color}; font-weight: bold; color: white; font-size: 13px;">${symbol}</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

const vehicleIcon = L.divIcon({
  className: 'vehicle-marker',
  html: `<div style="background: #00f2fe; border: 2px solid white; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px #00f2fe;" class="animate-pulse">🚛</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const hazardIcon = L.divIcon({
  className: 'hazard-marker',
  html: `<div style="background: #f43f5e; border: 2px solid white; border-radius: 50%; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px #f43f5e;" class="animate-hazard-pulse">⚠️</div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17]
});

// Map View Re-center Controller Component
function RecenterAutomatically({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom());
    }
  }, [center, zoom, map]);
  return null;
}

export default function InteractiveMap({ 
  routes = [], 
  selectedRouteIndex = 0, 
  blockages = [], 
  landmarks = {}, 
  vehiclePosition = null, 
  heavyRain = false,
  onUpvoteBlockage,
  disasterMode = false
}) {
  const defaultCenter = [25.5, 93.2];
  const [layers, setLayers] = useState({
    routes: true,
    riskHeatmap: true,
    blockages: true,
    fuelStations: true,
    hospitals: true,
    checkpoints: true
  });

  const toggleLayer = (key) => setLayers(prev => ({ ...prev, [key]: !prev[key] }));

  // Rain Drops Generator
  const rainDrops = Array.from({ length: 35 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 0.8}s`,
    duration: `${0.5 + Math.random() * 0.4}s`
  }));

  return (
    <div className="relative w-full h-[540px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-[#090d16]">
      
      {/* Heavy Rain Visual Overlay */}
      {heavyRain && (
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden bg-blue-950/20">
          <div className="absolute top-2 left-4 z-30 bg-blue-900/80 border border-cyan-500/50 text-cyan-300 text-xs px-3 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5 animate-pulse font-mono">
            <Radio className="w-3.5 h-3.5 text-cyan-400" /> MONSOON HEAVY RAIN ACTIVE (120mm/24h)
          </div>
          {rainDrops.map(drop => (
            <div
              key={drop.id}
              className="rain-drop"
              style={{
                left: drop.left,
                animationDelay: drop.animationDelay,
                animationDuration: drop.duration
              }}
            />
          ))}
        </div>
      )}

      {/* Layer Toggle Control Panel */}
      <div className="absolute top-4 right-4 z-30 bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl backdrop-blur-md text-xs shadow-lg space-y-1.5 max-w-[200px]">
        <div className="font-bold font-mono text-slate-300 border-b border-slate-800 pb-1 flex items-center justify-between">
          <span>Map Layers</span>
          <span className="text-[10px] text-cyan-400">NE Spatial</span>
        </div>
        <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
          <input type="checkbox" checked={layers.routes} onChange={() => toggleLayer('routes')} className="rounded accent-cyan-500" />
          <span>Candidate Routes</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
          <input type="checkbox" checked={layers.riskHeatmap} onChange={() => toggleLayer('riskHeatmap')} className="rounded accent-rose-500" />
          <span>Risk Heatmap Zones</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
          <input type="checkbox" checked={layers.blockages} onChange={() => toggleLayer('blockages')} className="rounded accent-amber-500" />
          <span>Blockages ({blockages.length})</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
          <input type="checkbox" checked={layers.fuelStations} onChange={() => toggleLayer('fuelStations')} className="rounded accent-emerald-500" />
          <span>Fuel Stations</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
          <input type="checkbox" checked={layers.hospitals} onChange={() => toggleLayer('hospitals')} className="rounded accent-blue-500" />
          <span>Hospitals</span>
        </label>
      </div>

      <MapContainer
        center={vehiclePosition || defaultCenter}
        zoom={7}
        className="w-full h-full z-10"
        scrollWheelZoom={true}
      >
        <RecenterAutomatically center={vehiclePosition} />
        
        {/* Dark Mode Tiles */}
        <TileLayer
         attribution='&copy; OpenStreetMap'
         url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
         className="dark-map-tiles"
        />

        {/* Candidate Polyline Corridors */}
        {layers.routes && routes.map((r, idx) => {
          const isSelected = idx === selectedRouteIndex;
          const color = isSelected ? '#00f2fe' : (idx === 1 ? '#10b981' : '#f59e0b');
          return (
            <React.Fragment key={r.id || idx}>
              <Polyline
                positions={r.polyline}
                pathOptions={{
                  color: color,
                  weight: isSelected ? 6 : 4,
                  opacity: isSelected ? 0.95 : 0.45,
                  dashArray: isSelected ? '10, 10' : undefined
                }}
              />
              {/* Waypoint markers */}
              {r.waypoints.map((wp, widx) => (
                <CircleMarker
                  key={`${r.id}-wp-${widx}`}
                  center={[wp.lat, wp.lng]}
                  radius={isSelected ? 5 : 3}
                  pathOptions={{ color: color, fillColor: color, fillOpacity: 0.8 }}
                >
                  <Popup className="custom-leaflet-popup">
                    <div className="text-xs font-sans text-slate-900">
                      <strong>{wp.name}</strong><br />
                      Elevation: {wp.elevation || 'N/A'}m
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </React.Fragment>
          );
        })}

        {/* Risk Heatmap Pulse Circles */}
        {layers.riskHeatmap && (
          <>
            {/* Kohima Landslide Zone */}
            <CircleMarker
              center={[25.6751, 94.1086]}
              radius={heavyRain ? 35 : 20}
              pathOptions={{
                color: '#f43f5e',
                fillColor: '#f43f5e',
                fillOpacity: heavyRain ? 0.45 : 0.25
              }}
            >
              <Popup>
                <div className="text-xs font-sans text-slate-900">
                  <strong className="text-rose-600">Landslide Risk Zone (Kohima Ridge)</strong><br />
                  Slope: 38° | Rainfall: {heavyRain ? '120mm (HIGH)' : 'Normal'}<br />
                  Historical Slide Rate: High
                </div>
              </Popup>
            </CircleMarker>

            {/* Jiribam Flood Zone */}
            <CircleMarker
              center={[24.8010, 93.1189]}
              radius={22}
              pathOptions={{
                color: '#3b82f6',
                fillColor: '#3b82f6',
                fillOpacity: 0.3
              }}
            >
              <Popup>
                <div className="text-xs font-sans text-slate-900">
                  <strong className="text-blue-600">Flood Prone Basin (Jiribam River)</strong><br />
                  Lowland river crossing segment.
                </div>
              </Popup>
            </CircleMarker>
          </>
        )}

        {/* Road Blockages Markers */}
        {layers.blockages && blockages.map((blk) => (
          <Marker
            key={blk.id}
            position={[blk.lat, blk.lng]}
            icon={hazardIcon}
          >
            <Popup>
              <div className="p-1 min-w-[200px] text-xs font-sans text-slate-900">
                <div className="flex items-center gap-1 text-rose-600 font-bold mb-1">
                  <AlertTriangle className="w-4 h-4" /> {blk.blockage_type.toUpperCase()} REPORT
                </div>
                <p className="font-semibold text-slate-800">{blk.location_name}</p>
                <p className="text-slate-600 mt-1">{blk.description}</p>
                <div className="mt-2 flex items-center justify-between border-t pt-1.5">
                  <span className="text-[10px] text-slate-500">TTL: {blk.ttl_remaining_mins || 300}m left</span>
                  <button
                    onClick={() => onUpvoteBlockage && onUpvoteBlockage(blk.id)}
                    className="flex items-center gap-1 bg-cyan-600 text-white px-2 py-0.5 rounded hover:bg-cyan-700 font-medium"
                  >
                    <ThumbsUp className="w-3 h-3" /> Upvote ({blk.upvotes})
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Fuel Stations */}
        {layers.fuelStations && (landmarks.fuel_stations || []).map((fs) => (
          <Marker
            key={fs.id}
            position={[fs.lat, fs.lng]}
            icon={createCustomIcon('#10b981', '⛽')}
          >
            <Popup>
              <div className="text-xs text-slate-900">
                <strong>{fs.name}</strong><br />
                Fuels: {fs.fuels ? fs.fuels.join(', ') : 'Diesel, Petrol'}<br />
                24/7 Open: {fs.open_247 ? 'Yes' : 'No'}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Hospitals */}
        {layers.hospitals && (landmarks.hospitals || []).map((h) => (
          <Marker
            key={h.id}
            position={[h.lat, h.lng]}
            icon={createCustomIcon('#3b82f6', '🏥')}
          >
            <Popup>
              <div className="text-xs text-slate-900">
                <strong>{h.name}</strong><br />
                Emergency Hotline: {h.phone}<br />
                Trauma Center: Available
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Moving Vehicle Marker */}
        {vehiclePosition && (
          <Marker
            position={vehiclePosition}
            icon={vehicleIcon}
          >
            <Popup>
              <div className="text-xs text-slate-900 font-bold">
                🚚 Emergency Freight (Guwahati → Imphal)<br />
                GPS Telematics Live Stream Active
              </div>
            </Popup>
          </Marker>
        )}

      </MapContainer>
    </div>
  );
}
