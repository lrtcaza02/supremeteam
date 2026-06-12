import React from 'react';
import { Sparkles, Hourglass, Zap, ShieldCheck, Activity, Brain } from 'lucide-react';

interface SimulatorConsoleProps {
  loadSheddingStage: number; // 0, 2, 4, 6
  setLoadSheddingStage: (val: number) => void;
  crimeThreatLevel: 'Low' | 'Medium' | 'High';
  setCrimeThreatLevel: (val: 'Low' | 'Medium' | 'High') => void;
  aiSyncActive: boolean;
  setAiSyncActive: (val: boolean) => void;
  
  // Metrics calculated dynamically
  uptimePercent: number;
  commuterHoursSaved: number;
  averageResponseTime: number; // hours
  safetyScore: number; // 0-100
  totalAccidentsPrevented: number;
}

export default function SimulatorConsole({
  loadSheddingStage,
  setLoadSheddingStage,
  crimeThreatLevel,
  setCrimeThreatLevel,
  aiSyncActive,
  setAiSyncActive,
  uptimePercent,
  commuterHoursSaved,
  averageResponseTime,
  safetyScore,
  totalAccidentsPrevented,
}: SimulatorConsoleProps) {
  return (
    <div id="simulation-console-root" className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 backdrop-blur-sm">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-3 mb-5">
        <div className="w-9 h-9 bg-cyan-950 text-cyan-400 rounded-lg flex items-center justify-center border border-cyan-800/40">
          <Activity className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest font-mono">
            Gauteng Metropolitan Simulation Engine
          </h3>
          <p className="text-xs text-slate-400">Model stress-test scenarios, grid blackouts, and police activity patterns live</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Stress-Test Controllers (Left) */}
        <div className="md:col-span-5 bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-4">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-2">
            Active Province-Wide Variables
          </h4>

          {/* Load Shedding stage slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
              <span className="text-slate-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-yellow-400" />
                Eskom Load Shedding
              </span>
              <span className="text-slate-200 font-semibold">
                {loadSheddingStage === 0 ? 'Normal / Clear Grid' : `Stage ${loadSheddingStage} Outage`}
              </span>
            </div>
            <div className="flex gap-1 bg-slate-900 p-1.5 rounded border border-slate-800/60">
              {[0, 2, 4, 6].map((stage) => (
                <button
                  key={stage}
                  id={`sim-loadshedding-${stage}`}
                  onClick={() => setLoadSheddingStage(stage)}
                  className={`flex-1 py-1 text-center font-mono text-[10px] rounded transition-all ${
                    loadSheddingStage === stage
                      ? 'bg-yellow-500 text-slate-950 font-bold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 bg-slate-950/40'
                  }`}
                >
                  {stage === 0 ? 'Grid OK' : `Stage ${stage}`}
                </button>
              ))}
            </div>
          </div>

          {/* Crime scale */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
              <span className="text-slate-400 flex items-center gap-1 mb-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
                Cable Syndicates Threat
              </span>
              <span className="text-slate-200 font-semibold">{crimeThreatLevel} Severity</span>
            </div>
            <div className="flex gap-1 bg-slate-900 p-1.5 rounded border border-slate-800/60">
              {(['Low', 'Medium', 'High'] as const).map((level) => (
                <button
                  key={level}
                  id={`sim-crime-${level.toLowerCase()}`}
                  onClick={() => setCrimeThreatLevel(level)}
                  className={`flex-1 py-1 text-center font-mono text-[10px] rounded transition-all ${
                    crimeThreatLevel === level
                      ? 'bg-rose-500 text-white font-bold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 bg-slate-950/40'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* AI Central Tuning Toggle */}
          <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-lg border border-slate-800">
            <div className="flex gap-2 items-start">
              <Brain className="w-4 h-4 text-cyan-400 mt-0.5" />
              <div>
                <span className="text-[11px] font-bold text-slate-300 uppercase block tracking-wider font-mono">
                  Gautrans AI Timing Sync
                </span>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Coordinate dynamic green waves on major routes.
                </p>
              </div>
            </div>
            <button
              id="sim-ai-sync-toggle"
              onClick={() => setAiSyncActive(!aiSyncActive)}
              className={`p-1.5 rounded-full border transition-all shrink-0 w-12 flex justify-start items-center relative ${
                aiSyncActive ? 'bg-indigo-600/30 border-indigo-500/50 justify-end' : 'bg-slate-950 border-slate-800'
              }`}
            >
              <span className={`w-4 h-4 rounded-full shadow-md transition-all ${
                aiSyncActive ? 'bg-indigo-400' : 'bg-slate-600'
              }`}></span>
            </button>
          </div>
        </div>

        {/* Dynamic Metric Readouts (Right) */}
        <div className="md:col-span-7 grid grid-cols-2 gap-4">
          {/* Uptime Gauge card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block font-bold">
                Overall Signal Uptime
              </span>
              <p className="text-2xl font-black font-mono tracking-tight text-white">
                {uptimePercent.toFixed(1)}%
              </p>
            </div>
            <div className="space-y-1.5 mt-3">
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div
                  style={{ width: `${uptimePercent}%` }}
                  className={`h-full transition-all duration-300 ${
                    uptimePercent > 90
                      ? 'bg-emerald-500'
                      : uptimePercent > 75
                      ? 'bg-yellow-500'
                      : 'bg-rose-500'
                  }`}
                ></div>
              </div>
              <p className="text-[9.5px] text-slate-500 leading-normal">
                {uptimePercent > 90 
                  ? 'Excellent. Gauteng metropolises are highly fluid and secure.' 
                  : 'Critical gridlocks forming. Commuters trapped in delays.'}
              </p>
            </div>
          </div>

          {/* Commuter delay hours saved card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block font-bold">
                Annual Commuter Hours Saved
              </span>
              <p className="text-2xl font-black font-mono tracking-tight text-emerald-400">
                {(commuterHoursSaved / 1000).toFixed(0)}k hrs
              </p>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed mt-4">
              <span className="text-emerald-500">✔</span> Calculated from decreased intersection queuing delays, adding roughly <strong className="text-white">R{(commuterHoursSaved * 12.5 / 1000).toFixed(0)}k</strong> back to GDP.
            </p>
          </div>

          {/* Response metrics card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block font-bold">
                Mean Fault Response Time
              </span>
              <p className="text-2xl font-black font-mono tracking-tight text-cyan-400">
                {averageResponseTime.toFixed(1)} hrs
              </p>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed mt-4">
              Baseline without telemetry was <strong className="text-white">72+ hrs</strong>. Telemetry, PotholeFixGP apps, and emergency crews dramatically drop delays.
            </p>
          </div>

          {/* Safety preventing accidents card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block font-bold">
                Safety & Accident Prevention
              </span>
              <p className="text-2xl font-black font-mono tracking-tight text-yellow-500">
                {safetyScore.toFixed(0)}/100
              </p>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed mt-4">
              Calculated from backup uptime at critical hubs, avoiding visual blackouts. Prevents roughly <strong className="text-white">{totalAccidentsPrevented} crashes</strong> monthly.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-950/40 border border-slate-800/80 p-3 rounded-lg mt-5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5 mb-1 sm:mb-0">
          <Hourglass className="w-3.5 h-3.5 text-cyan-400" />
          System Uptime calculates grid blackout offsets + cellular security cabinet alarm responses.
        </span>
        <span className="text-slate-500 text-[10px]">VER: GP-METRO-ENGINE-9.4.1</span>
      </div>
    </div>
  );
}
