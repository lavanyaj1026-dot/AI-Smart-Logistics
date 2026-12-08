import React, { useState, useEffect } from 'react';
import { checkCompliance } from '../services/api';
import { ShieldCheck, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

export default function ComplianceChecklist({ origin = "Guwahati", destination = "Imphal" }) {
  const [compliance, setCompliance] = useState(null);

  useEffect(() => {
    checkCompliance(origin, destination).then(data => setCompliance(data));
  }, [origin, destination]);

  if (!compliance) return null;

  return (
    <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <h3 className="font-mono text-xs font-bold text-white uppercase">PERMITS & BORDER COMPLIANCE CHECKLIST</h3>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">
          {compliance.overall_status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        {compliance.checkpoints.map((cp, i) => (
          <div key={i} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2">
            {cp.status === 'PASSED' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div>
              <span className="font-bold text-white block">{cp.name}</span>
              <span className="text-[10px] text-slate-400">{cp.details}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
