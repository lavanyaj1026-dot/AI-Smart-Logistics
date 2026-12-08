import React from 'react';
import DriverSafetyModal from '../components/DriverSafetyModal';
import { Truck, Navigation, AlertTriangle, Coffee, PhoneCall, ShieldCheck, MapPin } from 'lucide-react';

export default function DriverView({ onReportBlockage, onTriggerSOS, optimizationResult }) {
  const currentRoute = optimizationResult?.candidate_routes ? optimizationResult.candidate_routes[optimizationResult.recommended_route_index || 0] : null;

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Driver Mobile Header */}
      <div className="glass-panel p-4 rounded-2xl border border-blue-500/40 text-center space-y-1">
        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">DRIVER MOBILE NAVIGATION HUD</span>
        <h2 className="text-lg font-bold text-white flex items-center justify-center gap-2">
          <Truck className="w-5 h-5 text-blue-400" /> Rajesh Sharma (Tata Signa #AS-01-HC-8892)
        </h2>
        <span className="text-xs text-slate-400 block font-mono">Assigned Route: Guwahati → Imphal</span>
      </div>

      {/* Turn-by-Turn Rerouting Alert Box */}
      {currentRoute && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 border border-cyan-500/50 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
            <span className="flex items-center gap-1 font-bold">
              <Navigation className="w-4 h-4 text-cyan-400" /> AI ACTIVE NAVIGATION
            </span>
            <span>ETA: {currentRoute.predicted_eta_hrs} hrs</span>
          </div>

          <h3 className="font-bold text-white text-sm">{currentRoute.name}</h3>
          <p className="text-xs text-slate-300">{currentRoute.xai_reasons[0]}</p>

          <div className="flex items-center justify-between text-[11px] font-mono border-t border-slate-800 pt-2 text-slate-400">
            <span>Landslide Risk: <strong className="text-emerald-400">{int(currentRoute.landslide_risk_prob * 100)}%</strong></span>
            <span>Fuel Stops: <strong>3 Active</strong></span>
          </div>
        </div>
      )}

      {/* Driver Quick Action Buttons */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <button
          onClick={onReportBlockage}
          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 text-rose-400 font-bold font-mono flex flex-col items-center gap-1.5 shadow-lg"
        >
          <AlertTriangle className="w-6 h-6 text-rose-500" />
          <span>Report Road Hazard</span>
        </button>

        <button
          onClick={onTriggerSOS}
          className="p-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold font-mono flex flex-col items-center gap-1.5 shadow-glow-red animate-pulse"
        >
          <PhoneCall className="w-6 h-6 fill-current" />
          <span>1-Tap Emergency SOS</span>
        </button>
      </div>

      {/* Driver Safety & Fatigue Monitor */}
      <DriverSafetyModal onTriggerSOS={onTriggerSOS} />
    </div>
  );
}

function int(val) {
  return Math.round(val || 0);
}
