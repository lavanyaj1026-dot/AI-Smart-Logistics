import React, { useState, useEffect } from 'react';
import { getAuditLogs } from '../services/api';
import { FileText, Download, Search, CheckCircle2, RotateCcw } from 'lucide-react';

export default function AuditLogTable() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAuditLogs().then(data => setLogs(data));
  }, []);

  const filtered = logs.filter(l => 
    l.origin?.toLowerCase().includes(search.toLowerCase()) ||
    l.destination?.toLowerCase().includes(search.toLowerCase()) ||
    l.selected_route?.toLowerCase().includes(search.toLowerCase()) ||
    l.cargo_type?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      
      {/* Title & Download CSV */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-base font-bold font-mono text-white">DECISION AUDIT LOG & REASONING ARCHIVE</h2>
            <p className="text-xs text-slate-400">Complete record of AI predictions, factor scores, confidence & manual overrides</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Search audit log..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white outline-none focus:border-cyan-500 w-48"
            />
          </div>

          <a
            href="/api/v1/audit/export/csv"
            download="ne_logistics_decision_audit.csv"
            className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono text-xs flex items-center gap-1.5 shadow-glow-cyan"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </a>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/90 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-2.5">ID / Time</th>
              <th className="p-2.5">Corridor</th>
              <th className="p-2.5">Cargo / Vehicle</th>
              <th className="p-2.5">Selected Route</th>
              <th className="p-2.5">Confidence</th>
              <th className="p-2.5">Slide Risk</th>
              <th className="p-2.5">ETA</th>
              <th className="p-2.5">Override</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-4 text-center text-slate-500 font-mono">
                  No decision audit entries found.
                </td>
              </tr>
            ) : (
              filtered.map(l => (
                <tr key={l.id} className="hover:bg-slate-900/50">
                  <td className="p-2.5 font-mono text-slate-400">
                    #{l.id}<br />
                    <span className="text-[10px] text-slate-500">{l.timestamp}</span>
                  </td>
                  <td className="p-2.5 font-bold text-white">
                    {l.origin} → {l.destination}
                  </td>
                  <td className="p-2.5">
                    <span className="text-cyan-400 font-semibold">{l.cargo_type}</span><br />
                    <span className="text-slate-500 text-[10px]">{l.vehicle_type}</span>
                  </td>
                  <td className="p-2.5 font-mono text-slate-200">
                    {l.selected_route}
                  </td>
                  <td className="p-2.5 font-mono text-emerald-400 font-bold">
                    {l.confidence_pct}%
                  </td>
                  <td className="p-2.5 font-mono text-rose-400">
                    {l.landslide_risk_level}
                  </td>
                  <td className="p-2.5 font-mono text-cyan-300">
                    {l.eta_hours} hrs
                  </td>
                  <td className="p-2.5">
                    {l.manual_override ? (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-mono border border-amber-500/40">
                        OVERRIDDEN
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-mono">
                        AI BEST
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
