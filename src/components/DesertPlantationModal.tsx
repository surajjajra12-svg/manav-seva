/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Award, CheckCircle2, Trees, Leaf, RefreshCw, Star, Info, ShieldCheck } from 'lucide-react';
import { TreesSponsorship } from '../types';
// @ts-ignore
import plantationImage from '../assets/images/regenerated_image_1780477073202.jpg';

interface DesertPlantationModalProps {
  isOpen: boolean;
  onClose: () => void;
  plantations: TreesSponsorship[];
  onAddPlantation: (plant: Omit<TreesSponsorship, 'id' | 'amount' | 'date'>) => void;
}

export default function DesertPlantationModal({
  isOpen,
  onClose,
  plantations,
  onAddPlantation,
}: DesertPlantationModalProps) {
  const [sponsorName, setSponsorName] = useState('');
  const [treeSpecies, setTreeSpecies] = useState<'Khejri' | 'Rohida' | 'Kair' | 'Neem'>('Khejri');
  const [treeCount, setTreeCount] = useState<number>(1);
  const [dedication, setDedication] = useState('');
  
  // States for the planting simulation
  const [plantingStep, setPlantingStep] = useState<number>(0); // 0: Idle, 1: Drilling, 2: Fertilizing, 3: Protecting, 4: Done/Certificate.
  const [loadingStep, setLoadingStep] = useState(false);

  // ₹500 ($7 approx) per native tree planted including lifetime drip line care & metal tree-guard protection.
  const costPerTree = 500;
  const totalCost = treeCount * costPerTree;

  const speciesInfo = {
    Khejri: { name: 'Khejri (State Tree of Rajasthan)', scientific: 'Prosopis cineraria', description: 'Deep taproots reaching up to 36 meters. Survives extreme heat droughts, matches perfectly with local fodder systems, and provides sangri berries.', survivalRate: '92%' },
    Rohida: { name: 'Rohida (Desert Teak)', scientific: 'Tecomella undulata', description: 'Beats desertification with sand anchoring root clusters. Bears bright fiery marigold flowers that nurture desert bees and birds.', survivalRate: '88%' },
    Kair: { name: 'Kair Shrub', scientific: 'Capparis decidua', description: 'Extremely sturdy dry shrub. Rich green rootless branches that binds loose shifting sands and produces medicinal green berries.', survivalRate: '95%' },
    Neem: { name: 'Neem', scientific: 'Azadirachta indica', description: 'Bountiful therapeutic foliage. Naturally discourages crop insects, creates rapid organic shades, and purifies harsh warm drafts.', survivalRate: '90%' }
  };

  const handlePlant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sponsorName) return;

    setLoadingStep(true);
    setPlantingStep(1);

    // Drilling pit simulation
    setTimeout(() => {
      setPlantingStep(2);
      // Fertilizing simulation
      setTimeout(() => {
        setPlantingStep(3);
        // Schutzgitter und Wasseranschluss simulation
        setTimeout(() => {
          setPlantingStep(4);
          setLoadingStep(false);

          onAddPlantation({
            sponsorName,
            treeSpecies,
            count: treeCount,
          });
        }, 1200);
      }, 1200);
    }, 1200);
  };

  const handleReset = () => {
    setPlantingStep(0);
    setSponsorName('');
    setTreeSpecies('Khejri');
    setTreeCount(1);
    setDedication('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-ink-stone/75 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-surface rounded-xl border border-terracotta/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container border-b border-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-50 text-secondary">
              <Trees className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-on-surface">Desert Plantation & Eco-Greening</h3>
              <p className="text-sm text-on-surface-variant font-medium">Halting Thar Desertification through Traditional Agrarian Wisdom</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Top Banner Image of the actual plantation */}
          <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner bg-surface-dim relative border border-outline-variant/10 shrink-0">
            <img 
              className="w-full h-full object-cover"
              src={plantationImage}
              alt="Saplings grid desert sand"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Species detail database */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface border-b border-primary/20 pb-2 mb-3">Our Approved Native Sapling Library</h4>
                <p className="text-xs text-on-surface-variant mb-4 leading-relaxed font-sans">
                  The Trust strictly avoids exotic non-native water-guzzling varieties (like eucalyptus). We cultivate indigenous species in our nurseries that naturally live on salty groundwater.
                </p>

                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                  {Object.entries(speciesInfo).map(([key, sp]) => (
                    <div 
                      key={key} 
                      onClick={() => setTreeSpecies(key as any)}
                      className={`p-3 border rounded-lg text-left cursor-pointer transition-all ${treeSpecies === key ? 'bg-emerald-50/40 border-secondary' : 'bg-surface border-outline-variant/20'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-1.5">
                          <Leaf className="w-4 h-4 text-secondary" />
                          <span className="font-semibold text-sm text-on-surface">{sp.name}</span>
                        </div>
                        <span className="text-[10px] font-mono font-bold bg-emerald-100 text-on-secondary-container px-1.5 py-0.5 rounded">
                          Surg. Rate: {sp.survivalRate}
                        </span>
                      </div>
                      <span className="text-[10px] text-on-surface-variant font-medium block mt-0.5 whitespace-nowrap italic">{sp.scientific}</span>
                      <p className="text-xs text-on-surface-variant mt-1.5">{sp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Drip Irrigation highlight */}
              <div className="bg-sand-light/20 p-4 border border-outline-variant/10 rounded-xl">
                <h5 className="font-semibold text-sm text-on-surface flex items-center gap-1.5 mb-1.5">
                  <RefreshCw className="w-4 h-4 text-secondary animation-spin" /> Sustainable Micro Drip Infrastructure
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Every sponsored sapling is paired with dedicated 4mm drip feeder nozzles that supply sub-surface salt water during hot sunset hours (reducing evaporation). We surround them with concrete/metal wire meshes to guard them from stray deer and sheep until they reach 4 years of solid height.
                </p>
              </div>
            </div>

            {/* Right Column: Plant simulation & Certificate */}
            <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant/20 rounded-xl p-5 flex flex-col justify-between">
              
              {plantingStep === 0 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-on-surface mb-1 flex items-center gap-2">
                    <Trees className="w-5 h-5 text-secondary" /> Sponsor & Dedicate a Desert Tree
                  </h4>
                  <p className="text-xs text-on-surface-variant mb-4 font-sans leading-relaxed">
                    Sponsor native tree saplings for the Barmer forest block. Your sponsored trees are geo-mapped and backed by life care. You will immediately generate a printable PDF Certificate of Honor!
                  </p>

                  <form onSubmit={handlePlant} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Honoree / Sponsor Name *</label>
                      <input 
                        type="text" 
                        required
                        value={sponsorName}
                        onChange={(e) => setSponsorName(e.target.value)}
                        placeholder="e.g. Shakuntala Devi"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Tree Species *</label>
                        <select 
                          value={treeSpecies}
                          onChange={(e) => setTreeSpecies(e.target.value as any)}
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                        >
                          <option value="Khejri">Khejri Sapling</option>
                          <option value="Rohida">Rohida (Desert Teak)</option>
                          <option value="Kair">Kair Shrub</option>
                          <option value="Neem">Medical Neem Tree</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">How Many Trees? *</label>
                        <input 
                          type="number" 
                          min="1" 
                          max="100" 
                          required
                          value={treeCount}
                          onChange={(e) => setTreeCount(Math.max(1, Number(e.target.value)))}
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Dedication Line (Printed on Certificate)</label>
                      <input 
                        type="text" 
                        value={dedication}
                        onChange={(e) => setDedication(e.target.value)}
                        placeholder="e.g. planted in loving respect for Mother Earth / my parents"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-2.5 bg-secondary text-on-secondary font-bold text-sm rounded shadow hover:brightness-110 active:scale-95 transition-all"
                    >
                      Plant & Generate Certificate (₹{totalCost ? totalCost.toLocaleString('en-IN') : '500'})
                    </button>
                  </form>
                </div>
              )}

              {/* Simulation Progress States */}
              {plantingStep > 0 && plantingStep < 4 && (
                <div className="p-8 text-center flex flex-col items-center justify-center space-y-4 py-20 bg-surface rounded-xl border border-outline-variant/20">
                  <RefreshCw className="w-12 h-12 text-secondary animate-spin" />
                  
                  {plantingStep === 1 && (
                    <div>
                      <h5 className="font-serif text-lg font-bold">Phase 1: Digging Plantation Pit...</h5>
                      <p className="text-xs text-on-surface-variant mt-1">Sinking depth of 1.2 meters to find cool sub-surface moisture bounds in desert sand.</p>
                    </div>
                  )}

                  {plantingStep === 2 && (
                    <div>
                      <h5 className="font-serif text-lg font-bold text-primary">Phase 2: Preparing Organic Bio-Soil...</h5>
                      <p className="text-xs text-on-surface-variant mt-1">Injecting rich cow-digested manure fertilizer mixed with mustard oil residues to root shield the {treeSpecies}.</p>
                    </div>
                  )}

                  {plantingStep === 3 && (
                    <div>
                      <h5 className="font-serif text-lg font-bold text-secondary">Phase 3: Installing Drip Nozzle & Shield...</h5>
                      <p className="text-xs text-on-surface-variant mt-1">Anchoring the steel mesh tree guard and feeding the micro subwater drip-tubing pipe.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Final Generated Certificate of Honor */}
              {plantingStep === 4 && (
                <div className="flex flex-col h-full justify-between items-center space-y-4">
                  {/* Digital Certificate Design Card */}
                  <div className="w-full relative p-5 bg-surface-container border-4 border-double border-primary/40 rounded-xl space-y-4 text-center text-on-surface self-stretch shadow-inner">
                    <div className="absolute top-2 right-2 flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-secondary" />
                      <span className="text-[8px] font-mono font-bold text-secondary uppercase tracking-widest">VERIFIED TRUST LEDGER</span>
                    </div>

                    <div className="font-serif text-[10px] font-extrabold text-primary tracking-widest uppercase">JAY TEJAJI MANAV SEVA TRUST</div>
                    <div className="text-[8px] text-on-surface-variant uppercase tracking-wider -mt-3">NGO REGISTRATION: 80G/12A SEVA CHARITY</div>

                    <div className="font-serif text-xl font-bold tracking-tight text-on-surface mt-2">CERTIFICATE OF TREE DEDICATION</div>
                    <p className="text-[10px] text-on-surface-variant italic max-w-sm mx-auto leading-relaxed">
                      "This document certifies that the root sapling listed below has been planted inside the Barmer Trust greening block. It constitutes a direct action to combat Thar desertification."
                    </p>

                    <div className="border-t border-b border-outline-variant/30 py-3 space-y-1">
                      <div className="text-[9px] text-on-surface-variant uppercase">SAPLING SPONSOR</div>
                      <div className="font-serif text-base font-extrabold text-secondary tracking-wide uppercase">{sponsorName}</div>
                      {dedication && <div className="text-[10px] italic text-on-surface-variant">"{dedication}"</div>}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-left text-[10px] bg-surface p-2 rounded border border-outline-variant/15 font-mono">
                      <div>
                        <span className="opacity-75">SPECIES:</span> <span className="font-bold text-on-surface text-xs">{treeSpecies}</span>
                      </div>
                      <div>
                        <span className="opacity-75 font-sans">QUANTITY:</span> <span className="font-bold text-on-surface text-xs">{treeCount} Sapling(s)</span>
                      </div>
                      <div>
                        <span className="opacity-75">FEEDS:</span> <span className="text-secondary font-bold text-[9px]">Drip-Irrigated</span>
                      </div>
                      <div>
                        <span className="opacity-75">STATUS:</span> <span className="font-bold text-emerald-700">Root-Anchored</span>
                      </div>
                    </div>

                    <div className="text-[9px] text-on-surface-variant select-none">
                      Thank you for holding hands with the Desert Community.
                    </div>
                  </div>

                  <div className="flex gap-2 w-full">
                    <button 
                      onClick={() => window.print()}
                      className="flex-1 py-2 bg-primary text-on-primary font-bold text-xs rounded hover:brightness-110 transition-all select-none focus:outline-none"
                    >
                      Print Certificate
                    </button>
                    <button 
                      onClick={handleReset}
                      className="py-2 px-4 border border-outline-variant text-on-surface-variant font-semibold text-xs rounded hover:bg-surface-container transition-all"
                    >
                      Sponsor Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
