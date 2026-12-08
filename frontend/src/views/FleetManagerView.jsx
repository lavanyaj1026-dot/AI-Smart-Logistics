import React, { useState } from 'react';
import ComplianceChecklist from '../components/ComplianceChecklist';
import MultiStopPanel from '../components/MultiStopPanel';
import { Truck, ShieldCheck, TrendingUp, AlertTriangle, Users, DollarSign, Activity } from 'lucide-react';

export default function FleetManagerView({ optimizationResult }) {
  const [matchCargo, setMatchCargo] = useState('Emergency Medicines');
  const [matchWeight, setMatchWeight] = useState(3500);

  return (
    <div className="space-y-5">
      
      {/* Fleet KPI Stat Counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
        <div className="glass-panel p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[10px] uppercase">Active Fleet Size</span>
          <span className="text-xl font-bold text-white">42 Vehicles</span>
          <span className="text-[10px] text-emerald-400 block">38 On-Trip | 4 Maintenance</span>
        </div>

        <div className="glass-panel p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[10px] uppercase">On-Time Delivery Rate</span>
          <span className="text-xl font-bold text-emerald-400">96.4%</span>
          <span className="text-[10px] text-cyan-400 block">+4.2% vs Last Monsoon</span>
        </div>

        <div className="glass-panel p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[10px] uppercase">Landslide Avoidance Rate</span>
          <span className="text-xl font-bold text-cyan-400">100%</span>
          <span className="text-[10px] text-emerald-400 block">0 In-Transit Incidents</span>
        </div>

        <div className="glass-panel p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[10px] uppercase">Estimated Fuel & CO₂ Savings</span>
          <span className="text-xl font-bold text-amber-400">INR 1.45 Lakhs</span>
          <span className="text-[10px] text-slate-400 block">14.2 Tons CO₂ Saved</span>
        </div>
      </div>

      {/* Compliance & Border Checklist */}
      <ComplianceChecklist origin="Guwahati" destination="Imphal" />

      {/* Vehicle-Cargo Matching Utility */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 text-xs">
        <h3 className="font-mono text-sm font-bold text-white flex items-center gap-2">
          <Truck className="w-4 h-4 text-cyan-400" /> SMART VEHICLE-CARGO MATCHING ENGINE
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-slate-400 mb-1">Cargo Type</label>
            <input
              type="text"
              value={matchCargo}
              onChange={(e) => setMatchCargo(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Weight (kg)</label>
            <input
              type="number"
              value={matchWeight}
              onChange={(e) => setMatchWeight(parseFloat(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white outline-none"
            />
          </div>

          <div className="flex items-end">
            <div className="w-full p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-mono text-[11px]">
              RECOMMENDED VEHICLE: <strong>Eicher Pro 3019 (Cold Chain Reefer)</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Stop Last Mile Panel */}
      <MultiStopPanel />

    </div>
  );
}
