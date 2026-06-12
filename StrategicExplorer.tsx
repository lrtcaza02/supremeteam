import React, { useState, useMemo } from 'react';
import { initialIntersections } from './data/intersections';
import { Intersection, FaultReport, RoadmapPhaseId } from './types';
import GautengMap from './components/GautengMap';
import StrategicExplorer from './components/StrategicExplorer';
import SponsorPortal from './components/SponsorPortal';
import CitizenPortal from './components/CitizenPortal';
import SimulatorConsole from './components/SimulatorConsole';
import { Lightbulb, Map, Shield, Activity, Users, FileText, CheckCircle2, ChevronRight, HelpCircle, TrafficCone, Compass, ShieldAlert } from 'lucide-react';

export default function App() {
  const [intersections, setIntersections] = useState<Intersection[]>(initialIntersections);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'map' | 'simulator' | 'sponsor' | 'citizen' | 'policy'>('map');

  // Simulator configurations
  const [loadSheddingStage, setLoadSheddingStage] = useState<number>(2); // Starts with Stage 2 outage
  const [crimeThreatLevel, setCrimeThreatLevel] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [aiSyncActive, setAiSyncActive] = useState<boolean>(false);

  // Initial dummy reported tickets queue
  const [activeReports, setActiveReports] = useState<FaultReport[]>([
    {
      id: 'TKT-824',
      intersectionId: 'jhb-2',
      intersectionName: 'William Nicol Drive & Republic Road, Randburg',
      city: 'Johannesburg',
      issueType: 'Power Failure / Load Shedding',
      description: 'Entire intersection went offline at the beginning of the Stage 2 cycle. Massive heavy backlogs forming on republican exit.',
      reporterName: 'Sipho Nkosi',
      reportedAt: '10 mins ago',
      status: 'Pending',
      imageUrl: 'light_off.jpg'
    },
    {
      id: 'TKT-827',
      intersectionId: 'jhb-3',
      intersectionName: 'Jan Smuts Avenue & Empire Road, Braamfontein',
      city: 'Johannesburg',
      issueType: 'Vandalism',
      description: 'Sidewalk controller cabinet door forced open manually. Feeder wires cut and exposed.',
      reporterName: 'Liezel Meyer',
      reportedAt: '1 hour ago',
      status: 'Dispatched',
      imageUrl: 'vandalized_cabinet.jpg'
    },
    {
      id: 'TKT-830',
      intersectionId: 'eku-1',
      intersectionName: 'Rondebult Road & N17 Highway, Boksburg',
      city: 'Ekurhuleni',
      issueType: 'Cable Theft',
      description: 'Underground feeder wire dug up and cut from primary trench. Orange flashing caution lights blinking.',
      reporterName: 'Devan Govender',
      reportedAt: '2 hours ago',
      status: 'Pending',
      imageUrl: 'stolen_cable.jpg'
    }
  ]);

  // Handle reporting submit
  const handleAddReport = (reportData: Omit<FaultReport, 'id' | 'reportedAt' | 'status'>) => {
    const newId = `TKT-${Math.floor(100 + Math.random() * 900)}`;
    const newReport: FaultReport = {
      ...reportData,
      id: newId,
      reportedAt: 'Just now',
      status: 'Pending'
    };

    setActiveReports(prev => [newReport, ...prev]);

    // Dynamically degrade intersection status based on report
    setIntersections(prev =>
      prev.map(i => {
        if (i.id === reportData.intersectionId) {
          let convertedStatus: Intersection['status'] = 'Faulty';
          if (reportData.issueType === 'Vandalism' || reportData.issueType === 'Cable Theft') {
            convertedStatus = 'Vandalized';
          } else if (reportData.issueType === 'Power Failure / Load Shedding') {
            convertedStatus = 'LoadShedding';
          }
          
          return {
            ...i,
            status: convertedStatus,
            activeIssues: [...i.activeIssues, reportData.description],
            gisPriorityScore: Math.min(100, i.gisPriorityScore + 8),
            delaySecondsPerVehicle: Math.min(180, i.delaySecondsPerVehicle + 35)
          };
        }
        return i;
      })
    );
  };

  // Dispatch Repair Crew
  const handleDispatchTeam = (reportId: string) => {
    setActiveReports(prev =>
      prev.map(r => {
        if (r.id === reportId) {
          // Update intersection state to show "Crew Active"
          setIntersections(prevI =>
            prevI.map(i => {
              if (i.id === r.intersectionId) {
                return {
                  ...i,
                  status: 'UnderRepair'
                };
              }
              return i;
            })
          );
          return { ...r, status: 'Dispatched' };
        }
        return r;
      })
    );
  };

  // Mark Ticket as Resolved / Operationalized
  const handleResolveFault = (reportId: string) => {
    setActiveReports(prev =>
      prev.map(r => {
        if (r.id === reportId) {
          // Restore intersection state
          setIntersections(prevI =>
            prevI.map(i => {
              if (i.id === r.intersectionId) {
                return {
                  ...i,
                  status: 'Operational',
                  activeIssues: [],
                  gisPriorityScore: Math.max(10, i.gisPriorityScore - 15),
                  delaySecondsPerVehicle: i.controlType === 'AISmartSignal' ? 18 : 35
                };
              }
              return i;
            })
          );
          return { ...r, status: 'Resolved' };
        }
        return r;
      })
    );
  };

  // Sponsor / Adopt an intersection
  const handleSponsorIntersection = (intersectionId: string, companyName: string, tier: 'Silver' | 'Gold' | 'Platinum') => {
    setIntersections(prev =>
      prev.map(i => {
        if (i.id === intersectionId) {
          let newPower = i.hasBackupPower;
          let hasCCTV = i.hasCCTV;
          let hasAlarms = i.hasAlarms;
          let hasSafety = i.hasSafetyChamber;
          let controlType = i.controlType;

          if (tier === 'Silver') {
            newPower = 'UPS-Battery';
            hasAlarms = true;
          } else if (tier === 'Gold') {
            newPower = 'Solar';
            hasAlarms = true;
            hasSafety = true;
          } else if (tier === 'Platinum') {
            newPower = 'Solar';
            hasCCTV = true;
            hasAlarms = true;
            hasSafety = true;
            controlType = 'AISmartSignal';
          }

          return {
            ...i,
            status: 'Operational',
            adoptedBy: companyName,
            adoptionTier: tier,
            hasBackupPower: newPower,
            hasCCTV,
            hasAlarms,
            hasSafetyChamber: hasSafety,
            controlType,
            activeIssues: [],
            delaySecondsPerVehicle: tier === 'Platinum' ? 15 : 28,
            gisPriorityScore: Math.max(15, i.gisPriorityScore - 30)
          };
        }
        return i;
      })
    );
  };

  // Direct upgrade triggers on selected intersection card
  const handleTriggerAction = (id: string, action: 'deployBackup' | 'reinforce' | 'installCCTV' | 'optimizeAI') => {
    setIntersections(prev =>
      prev.map(i => {
        if (i.id === id) {
          const updated = { ...i };
          if (action === 'deployBackup') {
            updated.hasBackupPower = 'Solar';
            if (updated.status === 'LoadShedding') {
              updated.status = 'Operational';
              updated.activeIssues = updated.activeIssues.filter(iss => !iss.toLowerCase().includes('load shedding') && !iss.toLowerCase().includes('power'));
            }
          }
          if (action === 'reinforce') updated.hasSafetyChamber = true;
          if (action === 'installCCTV') {
            updated.hasCCTV = true;
            updated.hasAlarms = true;
          }
          if (action === 'optimizeAI') {
            updated.controlType = 'AISmartSignal';
            updated.delaySecondsPerVehicle = 18;
          }
          return updated;
        }
        return i;
      })
    );
  };

  // Get available unadopted intersections
  const unadaptedIntersections = useMemo(() => {
    return intersections.filter(i => !i.adoptedBy);
  }, [intersections]);

  // Live Metric Calculation Engine
  const metrics = useMemo(() => {
    let operationalCount = 0;
    let totalIntersections = intersections.length;
    let totalDelaySavedHoursDaily = 0;
    let totalResponseWeight = 0;
    let crimeRaidWeight = crimeThreatLevel === 'High' ? 1.4 : crimeThreatLevel === 'Low' ? 0.7 : 1.0;

    intersections.forEach(i => {
      // Determine actual live status based on load shedding and crime stress triggers
      let liveStatus = i.status;
      
      // If we have load shedding stage and no backup power, make it LoadShedding status
      if (loadSheddingStage > 0 && i.hasBackupPower === 'None' && i.status === 'Operational') {
        liveStatus = 'LoadShedding';
      }

      // If crime level is high and there's no protective chamber, some nodes suffer random vandalism
      if (crimeThreatLevel === 'High' && !i.hasSafetyChamber && i.status === 'Operational' && i.id.includes('3')) {
        liveStatus = 'Vandalized';
      }

      // Operational calculations
      const isLiveOperational = liveStatus === 'Operational' || i.status === 'UnderRepair';
      if (isLiveOperational) {
        operationalCount++;
      }

      // Delay metrics
      let baseDelay = i.delaySecondsPerVehicle;
      if (liveStatus !== 'Operational') {
        baseDelay += 120; // major standstill delay
      }
      
      // Calculate dynamic saving compared to historical unoptimized 140s delays
      const potentialSavedSecs = Math.max(0, 140 - baseDelay);
      const dailyCarsSavedHours = (potentialSavedSecs * i.dailyVolume) / 3600;
      totalDelaySavedHoursDaily += dailyCarsSavedHours;
    });

    const calculatedUptime = (operationalCount / totalIntersections) * 100;
    
    // Annualized delay saved hours
    let finalHoursSaved = Math.round(totalDelaySavedHoursDaily * 365);
    if (aiSyncActive) {
      finalHoursSaved = Math.round(finalHoursSaved * 1.35); // Boost efficiency by 35%
    }

    // Average Response Hours
    let baseResponse = 24; // standard dispatcher with app integration
    const pendingTickets = activeReports.filter(r => r.status === 'Pending').length;
    baseResponse += pendingTickets * 2.5; 
    baseResponse *= crimeRaidWeight;
    if (baseResponse < 4.0) baseResponse = 4.0;

    // Safety Index 
    let baseSafety = 50;
    baseSafety += (calculatedUptime / 100) * 40;
    if (aiSyncActive) baseSafety += 10;
    baseSafety = Math.min(100, Math.max(10, baseSafety));

    // Prevented accidents calculation
    const preventedCrashes = Math.max(0, Math.round((baseSafety - 40) * 1.7));

    return {
      uptimePercent: calculatedUptime,
      commuterHoursSaved: finalHoursSaved,
      averageResponseTime: baseResponse,
      safetyScore: baseSafety,
      totalAccidentsPrevented: preventedCrashes
    };
  }, [intersections, loadSheddingStage, crimeThreatLevel, aiSyncActive, activeReports]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500/20 selection:text-indigo-200 bento-mesh relative">
      
      {/* Background radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950 pointer-events-none -z-10" />

      {/* Bento-styled Top Navigation Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50 px-4 md:px-8 py-4 flex flex-col xl:flex-row items-center justify-between gap-4">
        
        {/* Brand details - inspired by design template */}
        <div className="flex items-center gap-4 self-start xl:self-auto">
          <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)] animate-pulse">
            <TrafficCone className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono">Provincial Command Hub</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 glow-green"></span>
            </div>
            <h1 className="text-xl font-black tracking-tight text-white font-mono flex items-center gap-2">
              GAUTENG TRAFFIC COMMAND
              <span className="bg-indigo-950 text-indigo-300 border border-indigo-800/60 font-mono text-[9px] px-1.5 py-0.5 rounded tracking-normal">v4.0 Live</span>
            </h1>
          </div>
        </div>

        {/* Dynamic Bento Navigation Tabs */}
        <nav className="flex bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 gap-1 overflow-x-auto self-stretch xl:self-auto custom-scrollbar">
          {[
            { id: 'map', icon: Map, label: 'GIS Live Map' },
            { id: 'simulator', icon: Activity, label: 'Stress Simulator' },
            { id: 'sponsor', icon: Users, label: 'Adopt-A-Light' },
            { id: 'citizen', icon: Compass, label: 'PotholeFixGP Reports' },
            { id: 'policy', icon: FileText, label: 'Strategic Plan' }
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`app-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all duration-250 cursor-pointer ${
                  isTabActive
                    ? 'bg-slate-800 text-white border border-slate-700 shadow-md shadow-black/40 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isTabActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Global Live Dashboard Metrics Tape - Exact replica design layout */}
        <div className="flex gap-2 bg-slate-900/30 p-1 rounded-2xl border border-slate-800/60 self-stretch xl:self-auto overflow-x-auto custom-scrollbar">
          <div className="bg-slate-900/60 border border-slate-800/50 px-3.5 py-1.5 rounded-xl min-w-[100px]">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 block">System Uptime</span>
            <span className="text-sm font-mono font-black text-emerald-400 flex items-center gap-1.5">
              {metrics.uptimePercent.toFixed(1)}%
              <span className="text-[9px] text-slate-500 font-normal font-sans">+4.2%</span>
            </span>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/50 px-3.5 py-1.5 rounded-xl min-w-[110px]">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Avg Response</span>
            <span className="text-sm font-mono font-black text-amber-400 flex items-center gap-1.5">
              {metrics.averageResponseTime.toFixed(1)}h
              <span className="text-[9px] text-slate-500 font-normal font-sans">-1.1h</span>
            </span>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/50 px-3.5 py-1.5 rounded-xl min-w-[95px]">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Safety Rating</span>
            <span className="text-sm font-mono font-black text-indigo-400 flex items-center gap-1.5">
              {metrics.safetyScore.toFixed(0)}/100
              <span className="text-[9px] text-emerald-400 font-normal font-sans">▲</span>
            </span>
          </div>
        </div>
      </header>

      {/* Primary Workspace Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6 animate-fade-in">
        
        {/* Short Executive Header Description banner */}
        <div className="bg-gradient-to-r from-slate-900/80 to-indigo-950/20 border border-slate-800/80 p-5 rounded-2xl flex flex-col relative overflow-hidden shrink-0">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 bg-gradient-to-br from-indigo-500/10 to-transparent w-44 h-44 rounded-full filter blur-xl opacity-40 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse glow-cyan"></div>
                <h2 className="text-sm font-black text-slate-100 uppercase tracking-wider font-mono">
                  Gauteng Grid Recovery: Integrated Tactical Initiative
                </h2>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-4xl">
                Mitigating extreme commuter delays across Johannesburg, Tshwane, and Ekurhuleni caused by high-impact cable theft, grid overloading, Eskom outages, and municipal backlog. Toggle simulations below or deploy Corporate-funded hybrid solar relays and smart locks to fortify critical junctions!
              </p>
            </div>
            
            {/* Quick action button to trigger Sponsor tab to immediately help */}
            <button
              id="action-partner-now"
              onClick={() => setActiveTab('sponsor')}
              className="bg-indigo-600 hover:bg-indigo-500 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 self-start md:self-auto transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 border border-indigo-400/30"
            >
              Partner Now
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Section Contents mapping corresponding tabs */}
        <div className="flex-1">
          {activeTab === 'map' && (
            <GautengMap
              intersections={intersections}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onTriggerAction={handleTriggerAction}
            />
          )}

          {activeTab === 'simulator' && (
            <SimulatorConsole
              loadSheddingStage={loadSheddingStage}
              setLoadSheddingStage={setLoadSheddingStage}
              crimeThreatLevel={crimeThreatLevel}
              setCrimeThreatLevel={setCrimeThreatLevel}
              aiSyncActive={aiSyncActive}
              setAiSyncActive={setAiSyncActive}
              uptimePercent={metrics.uptimePercent}
              commuterHoursSaved={metrics.commuterHoursSaved}
              averageResponseTime={metrics.averageResponseTime}
              safetyScore={metrics.safetyScore}
              totalAccidentsPrevented={metrics.totalAccidentsPrevented}
            />
          )}

          {activeTab === 'sponsor' && (
            <SponsorPortal
              unadaptedIntersections={unadaptedIntersections}
              onSponsor={handleSponsorIntersection}
            />
          )}

          {activeTab === 'citizen' && (
            <CitizenPortal
              intersections={intersections}
              activeFaultsList={activeReports}
              onSubmitReport={handleAddReport}
              onDispatchTeam={handleDispatchTeam}
              onResolveFault={handleResolveFault}
            />
          )}

          {activeTab === 'policy' && (
            <StrategicExplorer />
          )}
        </div>
      </main>

      {/* Global Bottom Credit Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-600 font-mono mt-auto shrink-0 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
          <span>GP Traffic Lights Explorer — Formulated against South African Municipal Standards SANS 1459</span>
          <span className="flex items-center gap-3">
            <span>Metros: City of Johannesburg, City of Tshwane, City of Ekurhuleni</span>
            <span>|</span>
            <span className="text-slate-500">© 2026 Gauteng Department of Roads & Transport</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
