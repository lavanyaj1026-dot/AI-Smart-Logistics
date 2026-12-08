import React from 'react';
import { ShieldAlert, AlertTriangle, Radio, PhoneCall, Building2, Layers, CheckCircle2 } from 'lucide-react';

export default function ControlRoomView({ disasterMode, setDisasterMode, blockages = [] }) {
  return (
    <div className="space-y-5">
      
      {/* Red Alert Disaster Header Banner */}
      <div className={`p-5 rounded-2xl border transition-all ${
        disasterMode 
          ? 'bg-rose-950/80 border-rose-500 shadow-glow-red' 
          : 'glass-panel border-slate-800'
      }`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${disasterMode ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-800 text-slate-400'}`}>
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                GOVERNMENT LOGISTICS & DISASTER RELIEF CONTROL ROOM
              </h2>
              <p className="text-xs text-slate-300">
                Regional hazard monitoring across 8 Northeast States (Assam, Meghalaya, Manipur, Nagaland, Mizoram, Tripura, Arunachal, Sikkim)
              </p>
            </div>
          </div>

          <button
            onClick={() => setDisasterMode(!disasterMode)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono border transition-all ${
              disasterMode 
                ? 'bg-rose-600 text-white border-rose-400 shadow-glow-red animate-pulse' 
                : 'bg-slate-800 hover:bg-slate-700 text-rose-400 border-slate-700'
            }`}
          >
            {disasterMode ? 'ACTIVE: DISASTER RELIEF MODE' : 'TOGGLE DISASTER RELIEF MODE'}
          </button>
        </div>
      </div>

      {/* Active Incident Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
        
        {/* Active Blockages Counter */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>Verified Road Blockages</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <span className="text-2xl font-bold text-rose-400">{blockages.length || 1} Active</span>
          <p className="text-[10px] text-slate-400 font-sans">Kohima-Mao segment (NH-2 dual landslips)</p>
        </div>

        {/* Emergency Relief Vehicles */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>Relief Fleet Deployed</span>
            <Radio className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-2xl font-bold text-cyan-400">18 Trucks</span>
          <p className="text-[10px] text-slate-400 font-sans">Carrying Medicines, Food Rations & Water Packets</p>
        </div>

        {/* Safe Corridor Access Rate */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>State Border Checkpoints</span>
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-bold text-emerald-400">5 / 5 Operational</span>
          <p className="text-[10px] text-slate-400 font-sans">E-Way Bills & Fastag Clearance Normal</p>
        </div>

      </div>

    </div>
  );
}
