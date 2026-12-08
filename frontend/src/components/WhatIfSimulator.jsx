import React from 'react';
import { Sliders, CloudRain, ShieldAlert, ArrowRight } from 'lucide-react';

export default function WhatIfSimulator({ tripData, onUpdateTripData }) {
  return (
    <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <h3 className="font-mono text-xs font-bold text-white uppercase">WHAT-IF SCENARIO SIMULATOR</h3>
        </div>
        <span className="text-[10px] text-cyan-400 font-mono">Live Recalculate</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        {/* Rainfall Slider */}
        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
          <div className="flex justify-between text-slate-400 mb-1">
            <span>24h Rainfall:</span>
            <span className="text-cyan-400 font-bold">{tripData.mock_rainfall_mm} mm</span>
          </div>
          <input
            type="range"
            min="0"
            max="250"
            step="10"
            value={tripData.mock_rainfall_mm}
            onChange={(e) => onUpdateTripData({ mock_rainfall_mm: parseFloat(e.target.value) })}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        {/* Traffic Density Dropdown */}
        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
          <label className="block text-slate-400 mb-1">Traffic Density:</label>
          <select
            value={tripData.mock_traffic_level}
            onChange={(e) => onUpdateTripData({ mock_traffic_level: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded p-1 text-slate-200 font-mono"
          >
            <option value="LIGHT">Light</option>
            <option value="NORMAL">Normal</option>
            <option value="HEAVY">Heavy</option>
            <option value="SEVERE">Severe Gridlock</option>
          </select>
        </div>

        {/* Road Closure Checkbox */}
        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2">
          <input
            type="checkbox"
            id="sim_closure"
            checked={tripData.mock_road_closure}
            onChange={(e) => onUpdateTripData({ mock_road_closure: e.target.checked })}
            className="w-4 h-4 rounded accent-rose-500 cursor-pointer"
          />
          <label htmlFor="sim_closure" className="text-rose-400 text-xs font-bold cursor-pointer select-none">
            Simulate Primary Corridor Blockage (Landslide)
          </label>
        </div>
      </div>
    </div>
  );
}
