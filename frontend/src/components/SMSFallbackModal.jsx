import React from 'react';
import { MessageSquare, WifiOff, X, Phone } from 'lucide-react';

export default function SMSFallbackModal({ isOpen, onClose, routeData }) {
  if (!isOpen) return null;

  const smsText = `[NER-LOGISTICS EMERGENCY SMS]
TRIP: Guwahati -> Imphal
ALERT: Landslide risk 78% on NH-2 Kohima Pass.
RECOMMENDED REROUTE: NH-27/NH-37 via Silchar & Jiribam Bypass (Dist: 525km, ETA: 16.5h).
SOS CONTROL ROOM: +91-361-2991000`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0f172a] border border-amber-500/40 rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-xs">
            <WifiOff className="w-4 h-4" /> OFFLINE SMS EMERGENCY FALLBACK
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-amber-300 whitespace-pre-wrap leading-relaxed">
          {smsText}
        </div>

        <p className="text-[11px] text-slate-400">
          When cellular data/internet is unavailable, the AI engine compresses critical rerouting & hazard warnings into short SMS text packets auto-sent to driver handsets and control room modems.
        </p>
      </div>
    </div>
  );
}
