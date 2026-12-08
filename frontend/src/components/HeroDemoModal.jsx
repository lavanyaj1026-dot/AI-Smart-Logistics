import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  X, 
  Radio, 
  CloudRain, 
  AlertTriangle, 
  Volume2, 
  CheckCircle2, 
  RotateCcw,
  FastForward,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';

export default function HeroDemoModal({ isOpen, onClose, onStepChange }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 1x or 2x

  const demoSteps = [
    {
      id: 1,
      title: "1. Dispatch & Trip Start",
      timeSec: 0,
      desc: "Emergency Medicine truck departs Guwahati Freight Depot bound for Imphal RIMS Hospital on primary NH-27/NH-2 corridor.",
      status: "Guwahati Depot",
      rain: false,
      risk: "LOW",
      vehiclePos: [26.1445, 91.7362]
    },
    {
      id: 2,
      title: "2. GPS & Telematics Active",
      timeSec: 10,
      desc: "Truck enters Nagaon bypass. Sensor telemetry stream & rainfall monitors active.",
      status: "Nagaon Bypass",
      rain: false,
      risk: "LOW",
      vehiclePos: [26.3452, 92.6835]
    },
    {
      id: 3,
      title: "3. Monsoon Heavy Rain Onset",
      timeSec: 25,
      desc: "Rainfall sensor detects sudden monsoon cloudburst (120mm/24h) approaching Dimapur-Kohima pass.",
      status: "Dimapur Checkpost",
      rain: true,
      risk: "MEDIUM",
      vehiclePos: [25.9068, 93.7271]
    },
    {
      id: 4,
      title: "4. Kohima Landslide Hazard Pulse",
      timeSec: 40,
      desc: "Kohima ridge segment landslide risk probability spikes to 78% (CRITICAL RED PULSE).",
      status: "Kohima Approach",
      rain: true,
      risk: "CRITICAL",
      vehiclePos: [25.7500, 93.9500]
    },
    {
      id: 5,
      title: "5. AI Voice Alert & Rerouting Trigger",
      timeSec: 55,
      desc: "AI flags route UNSAFE. Voice alert issued to driver: 'Attention: Landslide risk on Kohima pass. Redirecting to Silchar Bypass.'",
      status: "AI Decision Active",
      rain: true,
      risk: "REROUTING",
      vehiclePos: [25.7500, 93.9500],
      voiceText: "Attention Driver: High landslide hazard detected on Kohima pass. AI rerouting trip via Silchar Jiribam corridor."
    },
    {
      id: 6,
      title: "6. Safer Corridor Selected",
      timeSec: 70,
      desc: "AI selects NH-27/NH-37 via Silchar & Jiribam Bypass. Avoids high-elevation rockfalls.",
      status: "Silchar Bypass Active",
      rain: true,
      risk: "SAFE",
      vehiclePos: [24.8333, 92.7789]
    },
    {
      id: 7,
      title: "7. Control Room & Receiver Updated",
      timeSec: 80,
      desc: "Control room and Imphal RIMS Hospital receive live updated ETA (16.5 hrs). Medicine cold-chain preserved.",
      status: "Jiribam Basin",
      rain: false,
      risk: "SAFE",
      vehiclePos: [24.8010, 93.1189]
    },
    {
      id: 8,
      title: "8. Successful Safe Delivery",
      timeSec: 90,
      desc: "Vehicle safely arrives at Imphal East Depot. Zero damage, zero delay penalty.",
      status: "Imphal RIMS Hospital",
      rain: false,
      risk: "DELIVERED",
      vehiclePos: [24.8170, 93.9368]
    }
  ];

  // Speech Synthesizer for Driver Voice Alert
  const triggerVoiceAlert = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    let interval;
    if (isPlaying && isOpen) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < demoSteps.length - 1) {
            const nextStep = prev + 1;
            if (onStepChange) onStepChange(demoSteps[nextStep]);
            if (demoSteps[nextStep].voiceText) {
              triggerVoiceAlert(demoSteps[nextStep].voiceText);
            }
            return nextStep;
          } else {
            setIsPlaying(false);
            return prev;
          }
        });
      }, 5000 / speed); // 5 seconds per step at 1x
    }
    return () => clearInterval(interval);
  }, [isPlaying, isOpen, speed]);

  if (!isOpen) return null;

  const current = demoSteps[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0f172a] border border-cyan-500/40 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header Bar */}
        <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-500 text-slate-950 font-bold">
              <Play className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="text-base font-bold font-mono text-white">HERO DEMO SCENARIO (90-SECOND CINEMATIC PLAYBACK)</h2>
              <p className="text-xs text-cyan-400">Guwahati → Imphal Emergency Medicine Delivery under Monsoon Rainfall Trigger</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSpeed(speed === 1 ? 2 : 1)}
              className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-400 font-mono text-xs hover:bg-slate-700 flex items-center gap-1"
            >
              <FastForward className="w-3.5 h-3.5" /> Speed: {speed}x
            </button>
            <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto">
          
          {/* Timeline Sidebar (Steps 1 to 8) */}
          <div className="space-y-2 border-r border-slate-800 pr-4">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Scenario Timeline Steps
            </h3>
            {demoSteps.map((step, index) => {
              const isActive = index === currentStep;
              const isDone = index < currentStep;

              return (
                <div
                  key={step.id}
                  onClick={() => {
                    setCurrentStep(index);
                    if (onStepChange) onStepChange(demoSteps[index]);
                  }}
                  className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-glow-cyan font-bold' 
                      : isDone 
                      ? 'bg-slate-900/40 border-slate-800 text-slate-400' 
                      : 'bg-slate-900/20 border-slate-800/50 text-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px]">{step.title}</span>
                    <span className="text-[10px] text-slate-400">{step.timeSec}s</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Stage & Active Step Details */}
          <div className="md:col-span-2 space-y-4">
            
            {/* Step Card Banner */}
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  STEP {currentStep + 1} OF 8: {current.status}
                </span>
                <span className={`text-xs px-2.5 py-1 rounded font-bold font-mono ${
                  current.risk === 'CRITICAL' ? 'bg-rose-600 text-white animate-pulse' :
                  current.risk === 'REROUTING' ? 'bg-amber-500 text-slate-950 animate-pulse' :
                  'bg-emerald-500/20 text-emerald-400'
                }`}>
                  RISK: {current.risk}
                </span>
              </div>

              <h4 className="text-lg font-bold text-white">{current.title}</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>

              {current.voiceText && (
                <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-2 animate-pulse">
                  <Volume2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Driver Voice Alert:</strong> "{current.voiceText}"</span>
                </div>
              )}
            </div>

            {/* Impact Summary Card when completed */}
            {currentStep === demoSteps.length - 1 && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950 to-slate-900 border border-emerald-500/50 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold font-mono text-sm">
                  <ShieldCheck className="w-5 h-5" /> HERO DEMO COMPLETED SUCCESSFULLY
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Landslide Risk Avoided</span>
                    <span className="text-emerald-400 font-bold text-base">78%</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Transit Delay Prevented</span>
                    <span className="text-cyan-400 font-bold text-base">4.2 Hours</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Cold-Chain Integrity</span>
                    <span className="text-emerald-400 font-bold text-base">100% Safe</span>
                  </div>
                </div>
              </div>
            )}

            {/* Playback Controls */}
            <div className="flex items-center justify-between border-t border-slate-800 pt-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs flex items-center gap-2 shadow-glow-cyan"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                {isPlaying ? 'PAUSE PLAYBACK' : 'START AUTOMATIC PLAYBACK'}
              </button>

              <button
                onClick={() => {
                  setCurrentStep(0);
                  setIsPlaying(false);
                }}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
