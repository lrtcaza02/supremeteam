import React, { useState } from 'react';
import { Intersection, FaultReport } from '../types';
import { Shield, Sparkles, MapPin, Camera, CheckSquare, ListTodo, AlertCircle } from 'lucide-react';

interface CitizenPortalProps {
  intersections: Intersection[];
  activeFaultsList: FaultReport[];
  onSubmitReport: (report: Omit<FaultReport, 'id' | 'reportedAt' | 'status'>) => void;
  onDispatchTeam: (reportId: string) => void;
  onResolveFault: (reportId: string) => void;
}

export default function CitizenPortal({
  intersections,
  activeFaultsList,
  onSubmitReport,
  onDispatchTeam,
  onResolveFault,
}: CitizenPortalProps) {
  const [selectedIntersectionId, setSelectedIntersectionId] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [issueType, setIssueType] = useState<'Cable Theft' | 'Vandalism' | 'Power Failure / Load Shedding' | 'Faulty Bulb / Technical'>('Faulty Bulb / Technical');
  const [description, setDescription] = useState('');
  const [photoScenario, setPhotoScenario] = useState<string>('light_off.jpg');
  const [showFormModal, setShowFormModal] = useState(true);

  // Pre-configured virtual photos simulation
  const PHOTO_SCENARIOS = [
    { value: 'light_off.jpg', label: 'Dark Signal Head / Power Blackout', sampleLogo: '🔌' },
    { value: 'stolen_cable.jpg', label: 'Cut Copper Cable ground line', sampleLogo: '✂️' },
    { value: 'vandalized_cabinet.jpg', label: 'Pried-open Sidewalk Controller Cabinet', sampleLogo: '🚪' },
    { value: 'orange_flicker.jpg', label: 'Constant Flickering Amber Failure Node', sampleLogo: '⚠️' },
  ];

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIntersectionId || !reporterName.trim() || !description.trim()) return;

    const chosenIntersection = intersections.find((i) => i.id === selectedIntersectionId);
    if (!chosenIntersection) return;

    onSubmitReport({
      intersectionId: selectedIntersectionId,
      intersectionName: chosenIntersection.name,
      city: chosenIntersection.city,
      issueType,
      description,
      reporterName,
      imageUrl: photoScenario,
    });

    // Reset fields
    setDescription('');
    setReporterName('');
    setSelectedIntersectionId('');
  };

  return (
    <div id="citizen-portal-root" className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* PotholeFixGP Unified reporting module (Left Column) */}
      <div className="lg:col-span-6 bg-slate-900/60 p-5 rounded-xl border border-slate-800 backdrop-blur-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-4">
            <div className="w-9 h-9 bg-emerald-950 text-emerald-400 rounded-lg flex items-center justify-center border border-emerald-800/40 font-mono text-sm font-extrabold shadow-sm">
              GP
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest font-mono">
                PotholeFixGP Hub Integration
              </h3>
              <p className="text-xs text-slate-400">Citizen Mobile Traffic Light Reporting Interface</p>
            </div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-900 mb-5 text-xs text-slate-300 leading-relaxed">
            <p className="font-semibold text-emerald-400 mb-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Power of Crowdsourced Infrastructure Diagnostics
            </p>
            Residents can use our integrated portal to instantly flag failing signals. Real-time geolocated citizen alerts automatically bump the overall <b>GIS Priority Score</b> of intersections, which coordinates immediate city contractor dispatches dynamically.
          </div>

          <form onSubmit={handleCreateReport} className="space-y-4">
            {/* Operator Name */}
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block uppercase tracking-wider font-mono">
                Citizen Reporter Name
              </label>
              <input
                id="reporting-citizen-name"
                type="text"
                required
                placeholder="e.g. Sipho Nkosi / Liezel Meyer"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3.5 py-2.5 rounded-md border border-slate-800 focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            {/* Select Target Intersection */}
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block uppercase tracking-wider font-mono">
                Failed Crossing Location
              </label>
              <select
                id="reporting-intersection-select"
                required
                value={selectedIntersectionId}
                onChange={(e) => setSelectedIntersectionId(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3.5 py-2 rounded-md border border-slate-800 focus:outline-none focus:border-emerald-500/50 h-10"
              >
                <option value="">-- Choose intersection suffering fault --</option>
                {intersections.map((i) => (
                  <option key={i.id} value={i.id}>
                    [{i.city.substring(0, 3).toUpperCase()}] {i.name} (Status: {i.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Issue Category */}
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1.5 block uppercase tracking-wider font-mono">
                Fault Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'Faulty Bulb / Technical', label: 'Bulb/Technical' },
                  { id: 'Power Failure / Load Shedding', label: 'Grid Outage' },
                  { id: 'Vandalism', label: 'Vandalised Box' },
                  { id: 'Cable Theft', label: 'Cable Stripping' },
                ].map((tag) => (
                  <button
                    key={tag.id}
                    id={`issue-tag-${tag.id.replace(/\s+/g, '-').toLowerCase()}`}
                    type="button"
                    onClick={() => setIssueType(tag.id as any)}
                    className={`py-2 px-3 text-xs font-medium rounded-lg text-left border transition-all ${
                      issueType === tag.id
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-semibold'
                        : 'bg-slate-950/40 text-slate-400 border-slate-900 hover:bg-slate-950/80 hover:text-slate-200'
                    }`}
                  >
                    • {tag.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario photo trigger selection */}
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1.5 block uppercase tracking-wider font-mono">
                Incident Photo Diagnostic
              </label>
              <div className="flex flex-col gap-1.5 bg-slate-950 p-2.5 rounded-lg border border-slate-900">
                {PHOTO_SCENARIOS.map((p) => (
                  <button
                    key={p.value}
                    id={`photo-scen-${p.value}`}
                    type="button"
                    onClick={() => setPhotoScenario(p.value)}
                    className={`flex items-center justify-between text-left p-1.5 rounded transition-all ${
                      photoScenario === p.value
                        ? 'bg-slate-900 border border-emerald-500/40 text-emerald-400 font-semibold text-xs'
                        : 'hover:bg-slate-900/50 text-slate-400 text-xs'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-sm">{p.sampleLogo}</span>
                      <span>{p.label}</span>
                    </span>
                    <span className="text-[9px] font-mono text-slate-600 block shrink-0">[ATTACHED]</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description Details */}
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block uppercase tracking-wider font-mono">
                Detail Observations
              </label>
              <textarea
                id="reporting-details"
                rows={3}
                required
                placeholder="e.g. Sidewalk has been dug up near the storm drain and several pieces of black cable are left scattered. Traffic light is completely off."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-md border border-slate-800 focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            {/* Submit Report */}
            <button
              id="submit-fault-report"
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-3 rounded-lg shadow-md hover:shadow-emerald-500/10 transition-all flex items-center justify-center gap-1.5"
            >
              <Camera className="w-4 h-4" />
              Upload Photo & Dispatch Gauteng-wide Ticket
            </button>
          </form>
        </div>

        <div className="text-[10px] text-slate-500 font-mono mt-4 pt-4 border-t border-slate-800/60 leading-normal">
          * Citizens are reminded that filing fraudulent reports is a municipal code offense. High-accuracy telemetry verification occurs natively via machine vision systems.
        </div>
      </div>

      {/* Emergency Contractor Dispatch Queue terminal (Right Column) */}
      <div className="lg:col-span-6 bg-slate-950 p-5 rounded-xl border border-slate-900 flex flex-col justify-between max-h-[700px] overflow-y-auto font-mono">
        <div>
          <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest leading-none">
                Dispatch Command Queue
              </h3>
            </div>
            <span className="text-[9px] bg-slate-900 text-rose-400 px-1.5 py-0.5 rounded border border-rose-950">
              {activeFaultsList.filter((f) => f.status !== 'Resolved').length} Active Alerts
            </span>
          </div>

          <div className="space-y-3.5">
            {activeFaultsList.length === 0 ? (
              <div className="p-8 text-center text-slate-600 text-xs border border-dashed border-slate-900 rounded-lg">
                NO REGISTERED FAILURES ACTIVE
                <br />
                <span className="text-[9px] text-slate-700 block mt-1">Provincial signal network operating flawlessly</span>
              </div>
            ) : (
              activeFaultsList.map((item) => {
                let badgeColor = '';
                if (item.status === 'Pending') badgeColor = 'text-rose-400 bg-rose-950/20';
                if (item.status === 'Dispatched') badgeColor = 'text-amber-400 bg-amber-950/20';
                if (item.status === 'Resolved') badgeColor = 'text-emerald-400 bg-emerald-950/20';

                return (
                  <div
                    key={item.id}
                    id={`queue-item-${item.id}`}
                    className={`p-3 rounded-lg border text-xs leading-normal ${
                      item.status === 'Resolved'
                        ? 'border-slate-800/40 bg-slate-900/10 opacity-60'
                        : item.status === 'Dispatched'
                        ? 'border-amber-800/40 bg-amber-950/5'
                        : 'border-rose-900/60 bg-rose-950/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[9.5px] font-bold text-slate-400 uppercase">
                        Ticket: {item.id}
                      </span>
                      <span className={`text-[9.5px] uppercase font-bold tracking-wider px-1.5 py-0.3 rounded ${badgeColor}`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="font-semibold text-slate-200">
                        {item.intersectionName} <span className="text-slate-500 text-[10px]">({item.city})</span>
                      </p>
                      <p className="text-slate-400 text-[11px] line-clamp-2">
                        Issue: <b className="text-slate-300 font-medium">{item.issueType}</b> - {item.description}
                      </p>
                      <p className="text-[10px] text-slate-600 flex items-center gap-1">
                        Reported: <span className="text-slate-400">{item.reportedAt}</span> | By: <span className="text-slate-400">{item.reporterName}</span>
                      </p>
                    </div>

                    {/* Operational buttons inside Command Log */}
                    {item.status !== 'Resolved' && (
                      <div className="flex gap-2 mt-3.5 border-t border-slate-900/85 pt-2">
                        {item.status === 'Pending' && (
                          <button
                            id={`dispatch-ticket-${item.id}`}
                            onClick={() => onDispatchTeam(item.id)}
                            className="bg-slate-900 hover:bg-amber-950/30 text-amber-400 border border-amber-900/30 font-semibold px-2 py-1 text-[10px] rounded transition-all w-full flex items-center justify-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            Dispatch Repair Crew
                          </button>
                        )}
                        {item.status === 'Dispatched' && (
                          <button
                            id={`resolve-ticket-${item.id}`}
                            onClick={() => onResolveFault(item.id)}
                            className="bg-emerald-950/30 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 border border-emerald-800/30 font-bold px-2 py-1 text-[10px] rounded transition-all w-full flex items-center justify-center gap-1"
                          >
                            <CheckSquare className="w-3.5 h-3.5" />
                            Mark As Restored (SANS Verified)
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="text-[10px] text-slate-600 font-mono mt-4 pt-3 border-t border-slate-900 leading-normal flex items-center justify-between">
          <span>GP Emergency Operations Center (COJ, COT & COE)</span>
          <span>SYSTEM ONLINE</span>
        </div>
      </div>
    </div>
  );
}
