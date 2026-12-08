import React from 'react';
import { 
  ShieldAlert, 
  Truck, 
  Building2, 
  UserCheck, 
  Play, 
  Wifi, 
  WifiOff, 
  Moon, 
  Sun, 
  AlertTriangle,
  FileText,
  Layers,
  Sparkles
} from 'lucide-react';

export default function Header({ 
  role, 
  setRole, 
  disasterMode, 
  setDisasterMode, 
  onRunHeroDemo, 
  isOffline, 
  setIsOffline,
  activeTab,
  setActiveTab
}) {
  return (
    <header className={`w-full sticky top-0 z-40 transition-colors duration-500 border-b ${
      disasterMode 
        ? 'bg-red-950/90 border-rose-600/40 shadow-glow-red' 
        : 'bg-[#0a0f1d]/90 border-slate-800 shadow-lg'
    } backdrop-blur-md px-4 lg:px-6 py-3`}>
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
            disasterMode ? 'bg-rose-600 text-white animate-pulse' : 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-glow-cyan'
          }`}>
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg lg:text-xl font-bold tracking-tight font-mono text-white flex items-center gap-2">
                AI SMART LOGISTICS <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-mono">NER - SIH26002</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Smarter Routes. Safer Deliveries. Better Logistics.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('planner')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'planner' ? 'bg-cyan-500 text-slate-950 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Trip Command
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'analytics' ? 'bg-cyan-500 text-slate-950 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Predictive Analytics
          </button>
          <button
            onClick={() => setActiveTab('lastmile')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'lastmile' ? 'bg-cyan-500 text-slate-950 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Last-Mile 2-Opt
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'audit' ? 'bg-cyan-500 text-slate-950 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Audit Log
          </button>
        </nav>

        {/* Role Switcher & Controls */}
        <div className="flex items-center flex-wrap gap-2">
          
          {/* Role selector dropdown */}
          <div className="flex items-center bg-slate-900/90 rounded-lg p-1 border border-slate-800 text-xs">
            <button
              onClick={() => setRole('driver')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                role === 'driver' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Truck className="w-3.5 h-3.5" /> Driver
            </button>
            <button
              onClick={() => setRole('fleet')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                role === 'fleet' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" /> Fleet Mgr
            </button>
            <button
              onClick={() => setRole('control')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                role === 'control' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" /> Control Room
            </button>
          </div>

          {/* Disaster Mode Toggle */}
          <button
            onClick={() => setDisasterMode(!disasterMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              disasterMode 
                ? 'bg-rose-600 text-white border-rose-500 shadow-glow-red animate-pulse' 
                : 'bg-rose-950/40 text-rose-400 border-rose-800/60 hover:bg-rose-900/60'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {disasterMode ? 'DISASTER MODE ACTIVE' : 'Disaster Mode'}
          </button>

          {/* Hero Demo Launcher */}
          <button
            onClick={onRunHeroDemo}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-glow-cyan hover:brightness-110 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> RUN DEMO (90s)
          </button>

          {/* Offline Toggle */}
          <button
            onClick={() => setIsOffline(!isOffline)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              isOffline
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
            title="Toggle simulated offline PWA state"
          >
            {isOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5 text-emerald-400" />}
            {isOffline ? 'Offline Mode' : 'Online'}
          </button>

        </div>
      </div>
    </header>
  );
}
