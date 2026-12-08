import React, { useState } from 'react';
import { reportBlockage } from '../services/api';
import { AlertTriangle, X, Camera, MapPin, Send } from 'lucide-react';

export default function ReportBlockageModal({ isOpen, onClose, onBlockageReported }) {
  const [formData, setFormData] = useState({
    blockage_type: 'Landslide',
    location_name: 'Kohima - Mao Hill Segment (NH-2)',
    lat: 25.6751,
    lng: 94.1086,
    corridor_id: 'guwahati_imphal',
    description: 'Monsoon landslide blocking primary dual lanes. Clearance in progress.',
    severity: 'HIGH',
    ttl_hours: 12
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await reportBlockage(formData);
    onBlockageReported && onBlockageReported(res);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0f172a] border border-slate-800 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold font-mono text-sm">
            <AlertTriangle className="w-5 h-5" /> REPORT NEW ROAD BLOCKAGE
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block text-slate-400 font-medium mb-1">Blockage Type</label>
            <select
              value={formData.blockage_type}
              onChange={(e) => setFormData({ ...formData, blockage_type: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none"
            >
              <option value="Landslide">⛰️ Landslide / Rockfall</option>
              <option value="Flood">🌊 Flash Flood / River Overflow</option>
              <option value="Broken Bridge">🌉 Broken Bridge / Culvert Collapse</option>
              <option value="Bandh / Protest">🚫 Bandh / Local Protest Blockade</option>
              <option value="Accident">💥 Truck Accident Gridlock</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">Location Name & GPS Segment</label>
            <input
              type="text"
              value={formData.location_name}
              onChange={(e) => setFormData({ ...formData, location_name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">Description / Severity</label>
            <textarea
              rows="2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none"
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-dashed border-slate-700 text-center text-slate-400 space-y-1">
            <Camera className="w-6 h-6 mx-auto text-slate-500" />
            <span className="text-[11px] block">Photo Upload Simulation Attached</span>
            <span className="text-[9px] text-cyan-400 font-mono">GPS Metadata Tagged [25.6751, 94.1086]</span>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold font-mono text-xs flex items-center justify-center gap-2 shadow-glow-red"
          >
            <Send className="w-4 h-4" /> BROADCAST INCIDENT REPORT TO NETWORK
          </button>
        </form>

      </div>
    </div>
  );
}
