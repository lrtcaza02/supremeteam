import React, { useState } from 'react';
import { Intersection } from '../types';
import { Building, Award, PiggyBank, Briefcase, Sparkles, Check, CheckCircle2 } from 'lucide-react';

interface SponsorPortalProps {
  unadaptedIntersections: Intersection[];
  onSponsor: (
    intersectionId: string, 
    companyName: string, 
    tier: 'Silver' | 'Gold' | 'Platinum'
  ) => void;
}

export default function SponsorPortal({ unadaptedIntersections, onSponsor }: SponsorPortalProps) {
  const [companyName, setCompanyName] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [selectedTier, setSelectedTier] = useState<'Silver' | 'Gold' | 'Platinum'>('Gold');
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastSponsoredName, setLastSponsoredName] = useState('');

  const currentSelection = unadaptedIntersections.find(i => i.id === selectedId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !selectedId) return;

    onSponsor(selectedId, companyName, selectedTier);
    setLastSponsoredName(currentSelection?.name || '');
    setIsSuccess(true);
    // Reset form
    setCompanyName('');
    setSelectedId('');
  };

  const TIERS = [
    {
      id: 'Silver' as const,
      name: 'Silver Active Shield',
      cost: 'R35,000',
      description: 'Localized thick steel cabinet housing + heavy-duty 4-hour Backup UPS battery system.',
      features: [
        'Eliminates 90% of failures during Stage 1-4 load shedding',
        'Basic physical double-padlocked pad cabinet',
        'Gauteng GIS online sponsor branding credit'
      ],
      color: 'border-slate-400 text-slate-300 bg-slate-400/5'
    },
    {
      id: 'Gold' as const,
      name: 'Solar Grid Gold',
      cost: 'R75,000',
      description: 'High-mounted anti-tamper Solar Panels + long-cycle Lithium Iron LFP cells.',
      features: [
        'Immunity to continuous grid blackout schedules (100% solar supply)',
        'GPS-alarm tracking sensors inside power box',
        'Physical metallic signage placard at sponsored intersection'
      ],
      color: 'border-yellow-500/60 text-yellow-500 bg-yellow-500/5'
    },
    {
      id: 'Platinum' as const,
      name: 'Omni Defender Platinum',
      cost: 'R140,000',
      description: 'Dedicated concrete-encased subterranean chamber, solar cells, CCTV AI, and optical flow count.',
      features: [
        'Virtually impervious to steel-cut cable extraction (Underground bunkers)',
        'Live video security stream directly connected to local metro operations',
        'Priority smart-offset AI timing tuning for adjacent arteries',
        'Premium prominent co-branded steel signage plaque on both crossing arches'
      ],
      color: 'border-cyan-500/60 text-cyan-400 bg-cyan-500/5'
    }
  ];

  return (
    <div id="sponsor-portal-root" className="bg-slate-900/60 rounded-xl border border-slate-800 p-6 backdrop-blur-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-5">
          <div className="w-10 h-10 bg-yellow-950 text-yellow-500 rounded-xl flex items-center justify-center border border-yellow-800/40">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">"Adopt-a-Traffic-Light" Partnership Portal</h3>
            <p className="text-xs text-slate-400">Gauteng Business Partnership Program for uninterrupted safe economic movement.</p>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 mb-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mb-2 flex items-center gap-1">
            <Award className="w-4 h-4 text-yellow-400" />
            Strategic Public-Private Partnerships (PPP)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            By funding continuous green-light operations, corporations keep commuter corridors flowing smoothly, keeping client paths safe and reducing general cargo delay costs. In return for local capital expenditure support, corporate sponsors receive tax certificates, active CSR (Corporate Social Responsibility) scores, and highly visible physical and digital advertising placements at peak Gauteng traffic hubs.
          </p>
        </div>

        {isSuccess ? (
          <div className="p-6 bg-emerald-950/35 border border-emerald-800/40 rounded-xl text-center space-y-4 my-6">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <div>
              <h4 className="font-bold text-slate-100 text-lg">Thank You for Sponsoring!</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Your partnership proposal has been validated. <strong>{lastSponsoredName}</strong> has been successfully upgraded with protective infrastructure. The Gauteng provincial network is now safer and more transit-fluid because of you.
              </p>
            </div>
            <button
              onClick={() => setIsSuccess(false)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2 px-4 rounded-md transition-all"
            >
              Partner with Another Intersection
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Partner Name Input */}
              <div>
                <label className="text-xs font-semibold text-slate-400 mb-1.5 block uppercase tracking-wider font-mono">
                  Sponsoring Company Name
                </label>
                <input
                  id="sponsor-name-input"
                  type="text"
                  required
                  placeholder="e.g. Vodacom SA / Standard Bank"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-lg border border-slate-800 focus:outline-none focus:border-yellow-500/50"
                />
              </div>

              {/* Select Intersection to Sponsor */}
              <div>
                <label className="text-xs font-semibold text-slate-400 mb-1.5 block uppercase tracking-wider font-mono">
                  Select Vulnerable Intersection to Adopt
                </label>
                <select
                  id="sponsor-intersection-select"
                  required
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full bg-slate-950 text-white text-sm px-4 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-yellow-500/50 h-10"
                >
                  <option value="">-- Choose from available intersections --</option>
                  {unadaptedIntersections.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name} ({i.city}) - GIS Priority: {i.gisPriorityScore}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Select Tier Cards */}
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-2.5 block uppercase tracking-wider font-mono">
                Select Partnership Support Tier
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {TIERS.map((t) => {
                  const isTierSelected = selectedTier === t.id;
                  return (
                    <div
                      key={t.id}
                      id={`tier-card-${t.id.toLowerCase()}`}
                      onClick={() => setSelectedTier(t.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${t.color} ${
                        isTierSelected
                          ? 'border-opacity-100 scale-[1.01] shadow-lg shadow-yellow-500/5'
                          : 'border-opacity-20 hover:border-opacity-40'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-200 text-xs tracking-wide uppercase font-mono">
                            {t.name}
                          </span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isTierSelected ? 'bg-yellow-500 border-yellow-600' : 'border-slate-800'
                          }`}>
                            {isTierSelected && <Check className="w-3 h-3 text-slate-950 stroke-[3]" />}
                          </div>
                        </div>
                        <span className="text-lg font-extrabold block text-slate-100 font-mono mb-2">
                          {t.cost} <span className="text-[10px] text-slate-500 font-normal">Est CAPEX CAP</span>
                        </span>
                        <p className="text-[11px] text-slate-400 leading-snug mb-3.5">
                          {t.description}
                        </p>
                      </div>

                      <div className="border-t border-slate-900 pt-2">
                        <span className="text-[9px] uppercase font-mono text-slate-500 block font-bold mb-1">Protected Features:</span>
                        <ul className="space-y-1">
                          {t.features.map((feat, idx) => (
                            <li key={idx} className="text-[10px] text-slate-300 flex items-start gap-1">
                              <span className="text-yellow-500 shrink-0">•</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="submit-sponsor-btn"
              type="submit"
              disabled={!companyName.trim() || !selectedId}
              className={`w-full font-bold text-xs py-3 rounded-lg transition-all flex items-center justify-center gap-2 ${
                companyName.trim() && selectedId
                  ? 'bg-yellow-500 hover:bg-yellow-400 text-slate-950 cursor-pointer shadow-md shadow-yellow-500/10'
                  : 'bg-slate-950 text-slate-500 border border-slate-900 pointer-events-none'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Adopt Selected Intersection & Authorize Funding
            </button>
          </form>
        )}
      </div>

      <div className="text-[11px] text-slate-500 font-mono mt-4 flex items-center gap-1">
        <span>* Supported setups are compliant with South African National Standards (SANS 1459) and regulated by COJ / Tshwane Metro engineering by-laws.</span>
      </div>
    </div>
  );
}
