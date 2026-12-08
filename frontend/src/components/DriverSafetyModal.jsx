import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, Eye, Coffee, PhoneCall, CheckCircle2 } from 'lucide-react';

export default function DriverSafetyModal({ onTriggerSOS }) {
  const [drowsinessAlert, setDrowsinessAlert] = useState(false);
  const [sosSent, setSosSent] = useState(false);

  const triggerSimulationDrowsiness = () => {
    setDrowsinessAlert(true);
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance("Warning: Drowsiness detected. Please take a 15 minute rest stop at HPCL Hill Stop Kohima.");
      window.speechSynthesis.speak(u);
    }
  };

  const handleSOSClick = () => {
    setSosSent(true);
    onTriggerSOS && onTriggerSOS();
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-blue-400" />
          <div>
            <h3 className="font-mono text-sm font-bold text-white">DRIVER SAFETY & FATIGUE MONITOR</h3>
            <p className="text-xs text-slate-400">Continuous driving timer & 1-tap SOS emergency alert</p>
          </div>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono border border-blue-500/30">
          DRIVER VIEW
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        
        {/* Driving Timer */}
        <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[11px]">Continuous Driving Time</span>
          <span className="text-xl font-bold font-mono text-cyan-400">4 hrs 30 mins</span>
          <span className="text-[10px] text-slate-500 block">Max limit before rest: 6.0 hrs</span>
        </div>

        {/* Rest Stop Recommendation */}
        <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[11px] flex items-center gap-1">
            <Coffee className="w-3.5 h-3.5 text-amber-400" /> Next Safe Rest Stop
          </span>
          <span className="text-xs font-bold text-white block">HPCL Hill Stop Kohima</span>
          <span className="text-[10px] text-amber-400 font-mono block">Arriving in 22 mins (Parking & Tea)</span>
        </div>

        {/* Simulated Webcam Fatigue Trigger */}
        <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-slate-400 text-[11px]">Cam Eye-Aspect Fatigue Check</span>
          <button
            onClick={triggerSimulationDrowsiness}
            className="w-full py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono text-[11px] font-bold"
          >
            TEST DROWSINESS ALERT
          </button>
        </div>

      </div>

      {/* Drowsiness Warning Banner */}
      {drowsinessAlert && (
        <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-200 text-xs flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span><strong>FATIGUE WARNING:</strong> Eye closure duration exceeded threshold. Take a rest stop!</span>
          </div>
          <button onClick={() => setDrowsinessAlert(false)} className="px-2 py-0.5 rounded bg-amber-600 text-slate-950 font-bold text-[10px]">
            Dismiss
          </button>
        </div>
      )}

      {/* 1-Tap Big Pulsing SOS Button */}
      <button
        onClick={handleSOSClick}
        className={`w-full py-4 rounded-xl font-bold font-mono text-sm tracking-wider flex items-center justify-center gap-2 transition-all ${
          sosSent 
            ? 'bg-rose-600 text-white shadow-glow-red animate-pulse' 
            : 'bg-rose-600/90 hover:bg-rose-600 text-white shadow-lg'
        }`}
      >
        <PhoneCall className="w-5 h-5 fill-current" />
        {sosSent ? 'EMERGENCY SOS ALERT BROADCASTED TO CONTROL ROOM' : 'ONE-TAP EMERGENCY SOS BUTTON'}
      </button>
    </div>
  );
}
