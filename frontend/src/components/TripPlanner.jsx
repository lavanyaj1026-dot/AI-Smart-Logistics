import React, { useState } from 'react';
import { 
  MapPin, 
  Package, 
  Truck, 
  Clock, 
  CloudRain, 
  AlertTriangle, 
  ShieldAlert, 
  Sliders, 
  Flame, 
  UserCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function TripPlanner({ onOptimizeTrip, isLoading }) {
  const [formData, setFormData] = useState({
    source: 'Guwahati',
    destination: 'Imphal',
    cargo_type: 'Emergency Medicines',
    cargo_weight_kg: 3500,
    vehicle_type: 'Medium Freight Truck',
    vehicle_capacity_kg: 6000,
    vehicle_height_m: 3.2,
    deadline_hrs: 18.0,
    priority_level: 'CRITICAL',
    fuel_level_pct: 85,
    driver_name: 'Rajesh Sharma',
    mock_rainfall_mm: 120.0,
    mock_traffic_level: 'NORMAL',
    mock_road_closure: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? parseFloat(value) : value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onOptimizeTrip(formData);
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold font-mono text-white">Trip Planner & Cargo Parameters</h2>
            <p className="text-xs text-slate-400">Configure NE corridor, cargo type, vehicle, deadline & weather simulation</p>
          </div>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-slate-800 text-cyan-400 font-mono border border-slate-700">
          STEPPER UI
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        
        {/* Source & Destination */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Source (Origin)
            </label>
            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            >
              <option value="Guwahati">Guwahati (Assam Hub)</option>
              <option value="Silchar">Silchar (Valley Hub)</option>
              <option value="Shillong">Shillong (Meghalaya)</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-400" /> Destination
            </label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            >
              <option value="Imphal">Imphal (Manipur)</option>
              <option value="Shillong">Shillong (Meghalaya)</option>
              <option value="Agartala">Agartala (Tripura)</option>
              <option value="Aizawl">Aizawl (Mizoram)</option>
              <option value="Itanagar">Itanagar (Arunachal)</option>
            </select>
          </div>
        </div>

        {/* Cargo Type & Special Modes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <Package className="w-3.5 h-3.5 text-emerald-400" /> Cargo Type / Special Mode
            </label>
            <select
              name="cargo_type"
              value={formData.cargo_type}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            >
              <option value="Emergency Medicines">🚨 Emergency Medicines (Priority Safe)</option>
              <option value="Cold-Chain Perishables">❄️ Cold-Chain / Perishable</option>
              <option value="Fragile Electronics">📦 Fragile Cargo (Avoid Rough Roads)</option>
              <option value="General Freight">🚛 General Commercial Goods</option>
              <option value="Disaster Relief Supplies">🆘 Disaster Relief Supplies</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">Cargo Weight (kg)</label>
            <input
              type="number"
              name="cargo_weight_kg"
              value={formData.cargo_weight_kg}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Priority Level
            </label>
            <select
              name="priority_level"
              value={formData.priority_level}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none font-bold"
            >
              <option value="CRITICAL" className="text-rose-400 font-bold">CRITICAL (Medicines / SOS)</option>
              <option value="HIGH">HIGH (Time Sensitive)</option>
              <option value="NORMAL">NORMAL (Standard Delivery)</option>
            </select>
          </div>
        </div>

        {/* Vehicle Specs & Driver */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-blue-400" /> Vehicle Type
            </label>
            <select
              name="vehicle_type"
              value={formData.vehicle_type}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            >
              <option value="Medium Freight Truck">Medium Freight Truck (Tata Signa)</option>
              <option value="Reefer Cold Truck">Cold-Chain Reefer Truck (Eicher)</option>
              <option value="Heavy Multi-Axle">Heavy Multi-Axle Trailer</option>
              <option value="Light Cargo Pickup">Light Cargo Pickup (Mahindra)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" /> Deadline (Hours)
            </label>
            <input
              type="number"
              step="0.5"
              name="deadline_hrs"
              value={formData.deadline_hrs}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-400" /> Fuel Level (%)
            </label>
            <input
              type="number"
              name="fuel_level_pct"
              value={formData.fuel_level_pct}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:border-cyan-500 outline-none"
            />
          </div>
        </div>

        {/* What-If Weather & Closure Simulation Trigger */}
        <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-cyan-400 font-bold flex items-center gap-1.5">
              <CloudRain className="w-4 h-4 text-cyan-400" /> What-If Monsoon & Road Condition Simulation
            </span>
            <span className="text-[10px] text-slate-400">Live AI Recalculation</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Rainfall (24h)</span>
                <span className="text-cyan-400 font-bold">{formData.mock_rainfall_mm} mm</span>
              </div>
              <input
                type="range"
                min="0"
                max="250"
                step="10"
                name="mock_rainfall_mm"
                value={formData.mock_rainfall_mm}
                onChange={handleChange}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-[11px] mb-1">Traffic Density</label>
              <select
                name="mock_traffic_level"
                value={formData.mock_traffic_level}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-slate-200 outline-none"
              >
                <option value="LIGHT">Light Traffic</option>
                <option value="NORMAL">Normal Flow</option>
                <option value="HEAVY">Heavy Traffic</option>
                <option value="SEVERE">Severe Gridlock</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-4">
              <input
                type="checkbox"
                id="mock_road_closure"
                name="mock_road_closure"
                checked={formData.mock_road_closure}
                onChange={handleChange}
                className="w-4 h-4 rounded accent-rose-500"
              />
              <label htmlFor="mock_road_closure" className="text-slate-300 text-xs font-semibold cursor-pointer select-none text-rose-400">
                Simulate Primary Road Closure (Landslide/Bandh)
              </label>
            </div>
          </div>
        </div>

        {/* Submit Optimization Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:brightness-110 text-slate-950 font-bold font-mono tracking-wide shadow-glow-cyan transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <span>COMPUTING WEIGHTED MULTI-FACTOR AI ROUTE...</span>
          ) : (
            <>
              <Sparkles className="w-4 h-4 fill-current" /> RUN AI MULTI-FACTOR ROUTE OPTIMIZER
            </>
          )}
        </button>

      </form>
    </div>
  );
}
