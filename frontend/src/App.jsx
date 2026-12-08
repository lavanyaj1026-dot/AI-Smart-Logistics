import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NavigationPipeline from './components/NavigationPipeline';
import InteractiveMap from './components/MapContainer';
import TripPlanner from './components/TripPlanner';
import XAiCard from './components/XAiCard';
import HeroDemoModal from './components/HeroDemoModal';
import WhatIfSimulator from './components/WhatIfSimulator';
import CopilotChat from './components/CopilotChat';
import DriverSafetyModal from './components/DriverSafetyModal';
import AuditLogTable from './components/AuditLogTable';
import MultiStopPanel from './components/MultiStopPanel';
import ReportBlockageModal from './components/ReportBlockageModal';
import SMSFallbackModal from './components/SMSFallbackModal';

import DriverView from './views/DriverView';
import FleetManagerView from './views/FleetManagerView';
import ControlRoomView from './views/ControlRoomView';

import { optimizeTrip, getBlockages } from './services/api';
import { AlertCircle, WifiOff, ShieldCheck } from 'lucide-react';

export default function App() {
  const [role, setRole] = useState('fleet'); // 'driver', 'fleet', 'control'
  const [disasterMode, setDisasterMode] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [activeTab, setActiveTab] = useState('planner'); // 'planner', 'analytics', 'lastmile', 'audit'

  const [tripInput, setTripInput] = useState({
    source: 'Guwahati',
    destination: 'Imphal',
    cargo_type: 'Emergency Medicines',
    cargo_weight_kg: 3500,
    vehicle_type: 'Medium Freight Truck',
    vehicle_capacity_kg: 6000,
    vehicle_height_m: 3.2,
    deadline_hrs: 18.0,
    priority_level: 'CRITICAL',
    fuel_level_pct: 85,
    driver_name: 'Rajesh Sharma',
    mock_rainfall_mm: 120.0,
    mock_traffic_level: 'NORMAL',
    mock_road_closure: false
  });

  const [optimizationResult, setOptimizationResult] = useState(null);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const [blockages, setBlockages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Modals & Demo states
  const [heroDemoOpen, setHeroDemoOpen] = useState(false);
  const [reportBlockageOpen, setReportBlockageOpen] = useState(false);
  const [smsModalOpen, setSmsModalOpen] = useState(false);

  // Animated vehicle GPS coordinate
  const [vehiclePosition, setVehiclePosition] = useState([26.1445, 91.7362]);
  const [heavyRain, setHeavyRain] = useState(false);

  // Initial load
  useEffect(() => {
    runOptimization(tripInput);
    getBlockages().then(data => setBlockages(data));
  }, []);

  const runOptimization = async (inputData) => {
    setIsLoading(true);
    const result = await optimizeTrip(inputData);
    setOptimizationResult(result);
    setSelectedRouteIndex(result.recommended_route_index || 0);
    setHeavyRain(inputData.mock_rainfall_mm > 100 || inputData.mock_road_closure);
    setIsLoading(false);
  };

  const handleUpdateTripData = (updates) => {
    const updated = { ...tripInput, ...updates };
    setTripInput(updated);
    runOptimization(updated);
  };

  const handleManualOverride = (idx) => {
    setSelectedRouteIndex(idx);
    if (optimizationResult && optimizationResult.candidate_routes) {
      optimizationResult.recommended_route_index = idx;
    }
  };

  const handleHeroStepChange = (stepData) => {
    if (stepData.vehiclePos) {
      setVehiclePosition(stepData.vehiclePos);
    }
    setHeavyRain(stepData.rain);
    if (stepData.risk === 'CRITICAL' || stepData.risk === 'REROUTING') {
      // Switch selected route to alternate Silchar bypass route
      if (optimizationResult && optimizationResult.candidate_routes.length > 1) {
        setSelectedRouteIndex(1);
      }
    }
  };

  const handleTriggerSOS = () => {
    if (isOffline) {
      setSmsModalOpen(true);
    } else {
      alert("🚨 EMERGENCY SOS SIGNAL BROADCASTED TO CONTROL ROOM & NEIGRIHMS TRAUMA CENTER!");
    }
  };

  return (
    <div className={`min-[#100vh] flex flex-col font-sans transition-colors duration-500 ${
      disasterMode ? 'bg-[#1a0508] text-slate-100' : 'bg-[#0a0f1d] text-slate-100'
    }`}>
      
      {/* Top Command Bar Header */}
      <Header
        role={role}
        setRole={setRole}
        disasterMode={disasterMode}
        setDisasterMode={setDisasterMode}
        onRunHeroDemo={() => setHeroDemoOpen(true)}
        isOffline={isOffline}
        setIsOffline={setIsOffline}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Offline Status Warning Banner */}
      {isOffline && (
        <div className="bg-amber-950/80 border-b border-amber-500/40 text-amber-300 text-xs px-4 py-2 flex items-center justify-between font-mono animate-pulse">
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-amber-400" />
            <span>OFFLINE PWA MODE ACTIVE — Precomputed NE Corridors & IndexedDB Cache Active</span>
          </div>
          <button onClick={() => setSmsModalOpen(true)} className="px-2.5 py-0.5 rounded bg-amber-600 text-slate-950 font-bold">
            Simulate Emergency SMS
          </button>
        </div>
      )}

      {/* Animated Visual Workflow Pipeline */}
      <NavigationPipeline currentStep={heroDemoOpen ? 8 : (optimizationResult ? 5 : 1)} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
        
        {/* Role Views Switcher */}
        {role === 'driver' ? (
          <DriverView
            onReportBlockage={() => setReportBlockageOpen(true)}
            onTriggerSOS={handleTriggerSOS}
            optimizationResult={optimizationResult}
          />
        ) : role === 'control' ? (
          <ControlRoomView
            disasterMode={disasterMode}
            setDisasterMode={setDisasterMode}
            blockages={blockages}
          />
        ) : null}

        {/* Tab 1: Trip Command & Spatial Map View */}
        {activeTab === 'planner' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Trip Planner Form & What-If Sandbox */}
            <div className="lg:col-span-5 space-y-5">
              <TripPlanner
                onOptimizeTrip={(data) => {
                  setTripInput(data);
                  runOptimization(data);
                }}
                isLoading={isLoading}
              />

              <WhatIfSimulator
                tripData={tripInput}
                onUpdateTripData={handleUpdateTripData}
              />
            </div>

            {/* Right Column: Interactive Leaflet Map & Explainable AI Card */}
            <div className="lg:col-span-7 space-y-5">
              <InteractiveMap
                routes={optimizationResult?.candidate_routes || []}
                selectedRouteIndex={selectedRouteIndex}
                blockages={blockages}
                landmarks={optimizationResult?.landmarks || {}}
                vehiclePosition={vehiclePosition}
                heavyRain={heavyRain}
                disasterMode={disasterMode}
              />

              <XAiCard
                optimizationResult={optimizationResult}
                selectedRouteIndex={selectedRouteIndex}
                onSelectRoute={(idx) => setSelectedRouteIndex(idx)}
                onManualOverride={handleManualOverride}
              />
            </div>

          </div>
        )}

        {/* Tab 2: Predictive Analytics View */}
        {activeTab === 'analytics' && (
          <FleetManagerView optimizationResult={optimizationResult} />
        )}

        {/* Tab 3: Last-Mile 2-Opt Optimizer View */}
        {activeTab === 'lastmile' && (
          <MultiStopPanel />
        )}

        {/* Tab 4: Audit Log View */}
        {activeTab === 'audit' && (
          <AuditLogTable />
        )}

      </main>

      {/* Hero Demo Cinematic Playback Modal */}
      <HeroDemoModal
        isOpen={heroDemoOpen}
        onClose={() => setHeroDemoOpen(false)}
        onStepChange={handleHeroStepChange}
      />

      {/* Driver Blockage Reporting Modal */}
      <ReportBlockageModal
        isOpen={reportBlockageOpen}
        onClose={() => setReportBlockageOpen(false)}
        onBlockageReported={(newBlk) => setBlockages(prev => [newBlk, ...prev])}
      />

      {/* SMS Emergency Fallback Modal */}
      <SMSFallbackModal
        isOpen={smsModalOpen}
        onClose={() => setSmsModalOpen(false)}
        routeData={optimizationResult}
      />

      {/* Floating AI Logistics Copilot Chat */}
      <CopilotChat />

      {/* Judge Closing Statement Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-[#070b14] py-6 px-4 text-center text-xs text-slate-400 space-y-2">
        <p className="font-mono text-cyan-400 font-bold max-w-4xl mx-auto leading-relaxed">
          "Predict the situation. Understand the risk. Choose the suitable route. Monitor the journey. Warn the driver. Protect critical cargo. Reroute when conditions change. Deliver safely and efficiently."
        </p>
        <p className="text-[10px] text-slate-500 font-mono">
          AI SMART LOGISTICS FOR THE NORTHEAST REGION (NER) — SIH26002 Prototype | Built with React, Tailwind, Leaflet, FastAPI & scikit-learn
        </p>
      </footer>

    </div>
  );
}
