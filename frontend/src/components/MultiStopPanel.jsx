import React, { useState } from 'react';
import { optimizeLastMile } from '../services/api';
import { Layers, MapPin, ArrowRight, CheckCircle2, Sparkles, RefreshCw } from 'lucide-react';

export default function MultiStopPanel() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRunOptimizer = async () => {
    setIsLoading(true);
    const res = await optimizeLastMile();
    setData(res);
    setIsLoading(false);
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-400" />
          <div>
            <h2 className="text-base font-bold font-mono text-white">MULTI-STOP LAST-MILE VILLAGE OPTIMIZER (2-OPT)</h2>
            <p className="text-xs text-slate-400">Optimize village delivery sequence & reduce empty return trips</p>
          </div>
        </div>

        <button
          onClick={handleRunOptimizer}
          disabled={isLoading}
          className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono text-xs flex items-center gap-1.5 shadow-glow-cyan"
        >
          <Sparkles className="w-3.5 h-3.5 fill-current" /> RUN 2-OPT VILLAGE ALGORITHM
        </button>
      </div>

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          
          {/* Distance Saved Card */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-slate-400 block text-[11px]">Original Sequential Distance</span>
            <span className="text-lg font-bold font-mono text-slate-400 line-through">{data.original_distance_km} km</span>
            <span className="text-slate-400 block text-[11px] pt-1">Optimized 2-Opt Distance</span>
            <span className="text-2xl font-bold font-mono text-emerald-400">{data.optimized_distance_km} km</span>
            <div className="p-2 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
              🎉 SAVED {data.distance_saved_km} KM ({data.percentage_saved}% DISTANCE REDUCTION)
            </div>
          </div>

          {/* Optimized Sequence */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2">
            <h4 className="font-mono text-xs font-bold text-slate-200">OPTIMIZED STOP SEQUENCE</h4>
            <div className="space-y-1.5 font-mono text-[11px]">
              {data.stop_sequence.map((stop, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-cyan-400 flex items-center justify-center font-bold text-[10px]">
                    {i + 1}
                  </span>
                  <span>{stop.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Return Load Matching */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2">
            <h4 className="font-mono text-xs font-bold text-cyan-400 flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5" /> RETURN-LOAD MATCHING
            </h4>
            <p className="text-slate-300">{data.return_load_matching.matched_return_cargo}</p>
            <div className="text-[11px] text-slate-400 space-y-1">
              <div>Pickup: <strong className="text-white">{data.return_load_matching.pickup_location}</strong></div>
              <div>Dropoff: <strong className="text-white">{data.return_load_matching.delivery_destination}</strong></div>
              <div className="text-emerald-400 font-bold pt-1">
                Empty Trips Reduced by {data.return_load_matching.empty_trip_reduction_pct}% (+INR {data.return_load_matching.extra_revenue_inr} Revenue)
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
