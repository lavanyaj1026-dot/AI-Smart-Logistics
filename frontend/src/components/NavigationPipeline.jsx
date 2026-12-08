import React from 'react';
import { 
  FileText, 
  Database, 
  Cpu, 
  TrendingUp, 
  ShieldCheck, 
  MapPin, 
  Activity, 
  RefreshCw, 
  CheckCircle2 
} from 'lucide-react';

export default function NavigationPipeline({ currentStep = 5 }) {
  const steps = [
    { id: 1, label: 'Trip Details', icon: FileText },
    { id: 2, label: 'Real-time & Historical Data', icon: Database },
    { id: 3, label: 'AI Prediction Engine', icon: Cpu },
    { id: 4, label: 'Risk + ETA + Cost', icon: TrendingUp },
    { id: 5, label: 'Route Optimization', icon: ShieldCheck },
    { id: 6, label: 'Best Route', icon: MapPin },
    { id: 7, label: 'Continuous Monitoring', icon: Activity },
    { id: 8, label: 'Dynamic Rerouting', icon: RefreshCw },
    { id: 9, label: 'Safe Delivery', icon: CheckCircle2 },
  ];

  return (
    <div className="w-full bg-slate-900/60 border-y border-slate-800/80 px-4 py-2.5 overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between min-w-[850px] gap-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = step.id === currentStep;
          const isPassed = step.id < currentStep;

          return (
            <React.Fragment key={step.id}>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                  isActive 
                    ? 'bg-cyan-500 text-slate-950 shadow-glow-cyan animate-pulse scale-110' 
                    : isPassed
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className={`text-xs font-mono whitespace-nowrap ${
                  isActive ? 'text-cyan-400 font-bold' : isPassed ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {step.label}
                </span>
              </div>

              {idx < steps.length - 1 && (
                <div className={`h-[2px] flex-1 min-w-[20px] rounded transition-all ${
                  isPassed ? 'bg-emerald-500/50' : 'bg-slate-800'
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
