import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { 
  BrainCircuit, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  RotateCcw, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function XAiCard({ 
  optimizationResult, 
  selectedRouteIndex = 0, 
  onSelectRoute,
  onManualOverride
}) {
  if (!optimizationResult || !optimizationResult.candidate_routes) {
    return (
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 text-center text-slate-400">
        <BrainCircuit className="w-12 h-12 mx-auto text-slate-600 mb-2 animate-pulse" />
        <p className="font-mono text-sm">Run AI Route Optimizer to view Explainable AI Rationale</p>
      </div>
    );
  }

  const { candidate_routes, confidence_pct, safe_travel_window_msg, weather_summary } = optimizationResult;
  const currentRoute = candidate_routes[selectedRouteIndex] || candidate_routes[0];

  // Colors for Recharts feature contributions
  const getBarColor = (val) => val >= 0 ? '#10b981' : '#f43f5e';

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 shadow-2xl space-y-5">
      
      {/* Title & AI Confidence Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-glow-cyan">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold font-mono text-white">EXPLAINABLE AI ("WHY THIS ROUTE?")</h2>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                XAI ENGINE READY
              </span>
            </div>
            <p className="text-xs text-slate-400">{weather_summary}</p>
          </div>
        </div>

        {/* Confidence Gauge */}
        <div className="flex items-center gap-3 bg-slate-900/90 px-3.5 py-1.5 rounded-xl border border-slate-800">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">AI Recommendation Confidence</span>
            <span className="text-lg font-bold font-mono text-cyan-400">{confidence_pct}%</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center font-mono font-bold text-xs text-cyan-300">
            {confidence_pct > 85 ? 'HIGH' : 'MED'}
          </div>
        </div>
      </div>

      {/* Safe Travel Window Alert Banner */}
      <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-start gap-2.5 text-xs text-cyan-200">
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong className="font-mono text-cyan-400">SAFER TRAVEL WINDOW ADVISORY:</strong>
          <p className="mt-0.5">{safe_travel_window_msg}</p>
        </div>
      </div>

      {/* Candidate Routes Selection Buttons */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-mono uppercase tracking-wider block">
          Evaluated Candidate Corridors ({candidate_routes.length})
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {candidate_routes.map((route, idx) => {
            const isSelected = idx === selectedRouteIndex;
            const isRec = route.is_recommended;
            const riskColor = route.overall_risk_level === 'LOW' ? 'text-emerald-400 border-emerald-500/40 bg-emerald-950/20'
                            : route.overall_risk_level === 'MEDIUM' ? 'text-amber-400 border-amber-500/40 bg-amber-950/20'
                            : 'text-rose-400 border-rose-500/40 bg-rose-950/20';

            return (
              <div
                key={route.id}
                onClick={() => onSelectRoute(idx)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-cyan-500 bg-slate-900 shadow-glow-cyan' 
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-xs text-white line-clamp-1">{route.name}</span>
                  {isRec && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500 text-slate-950 font-bold font-mono">
                      BEST AI MATCH
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-2">
                  <span>{route.distance_km} km</span>
                  <span>ETA: {route.predicted_eta_hrs} hrs</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${riskColor}`}>
                    {route.overall_risk_level} RISK
                  </span>
                </div>

                {/* Manual Override Action Button */}
                {!isSelected && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onManualOverride(idx);
                    }}
                    className="mt-2.5 w-full py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono flex items-center justify-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3 text-cyan-400" /> Manual Override
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Rationale & Feature Contribution Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
        
        {/* Natural Language Reasons */}
        <div className="space-y-2">
          <h3 className="font-mono font-bold text-slate-200 flex items-center gap-1.5 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> AI RATIONALE FOR SELECTED ROUTE
          </h3>
          <ul className="space-y-1.5">
            {currentRoute.xai_reasons.map((reason, i) => (
              <li key={i} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Feature Contribution Chart (SHAP style) */}
        <div className="space-y-2">
          <h3 className="font-mono font-bold text-slate-200 flex items-center gap-1.5 text-xs">
            <Sparkles className="w-4 h-4 text-cyan-400" /> FACTOR CONTRIBUTION SCORE (SHAP)
          </h3>
          
          <div className="h-[140px] w-full bg-slate-900/80 rounded-xl p-2 border border-slate-800">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={currentRoute.feature_contributions}
                layout="vertical"
                margin={{ top: 5, right: 15, left: 20, bottom: 5 }}
              >
                <XAxis type="number" stroke="#64748b" fontSize={10} />
                <YAxis dataKey="feature" type="category" stroke="#94a3b8" fontSize={9} width={90} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontSize: '11px' }}
                />
                <Bar dataKey="weight" radius={[0, 4, 4, 0]}>
                  {currentRoute.feature_contributions.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(entry.weight)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
