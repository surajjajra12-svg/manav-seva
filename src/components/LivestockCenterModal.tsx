/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Heart, ShieldAlert, CheckCircle2, Trees, Notebook, HelpCircle } from 'lucide-react';
import { VolunteerSignUp } from '../types';
// @ts-ignore
import livestockImage from '../assets/images/regenerated_image_1780476841828.jpg';

interface LivestockCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  volunteers: VolunteerSignUp[];
  onAddVolunteer: (volunteer: Omit<VolunteerSignUp, 'id' | 'date'>) => void;
}

export default function LivestockCenterModal({
  isOpen,
  onClose,
  volunteers,
  onAddVolunteer,
}: LivestockCenterModalProps) {
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volPhone, setVolPhone] = useState('');
  const [interest, setInterest] = useState<'gaushala' | 'plantation' | 'kitchen' | 'elderly' | 'general'>('gaushala');
  const [experience, setExperience] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Cattle information cards
  const cowProfiles = [
    { name: 'Gauri', breed: 'Tharparkar (Thar indigenous)', age: '6 Years', story: 'Rescued from severe heat drought in remote Barmer outback. She is very gentle, loved by children.', yield: '8-10 Liters/day' },
    { name: 'Ganga', breed: 'Sahiwal', age: '4 Years', story: 'A gifted cow from a small rural farming household who migrated. Ganga has striking golden orange skin.', yield: '12-14 Liters/day' },
    { name: 'Kamdhenu', breed: 'Gir (Indian Milking)', age: '8 Years', story: 'Brought to us with leg fracture due to street plastic ingestion. Fully recovered after 4 months of surgical care.', yield: '15 Liters/day' },
    { name: 'Rani', breed: 'Kankrej (Majestic horned)', age: '5 Years', story: 'Rescued from abandonment. Queen-like posture, famous for her heavy hump and dynamic walking gait.', yield: '6-8 Liters/day' }
  ];

  const [activeCowIdx, setActiveCowIdx] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName || !volEmail || !volPhone) return;

    onAddVolunteer({
      name: volName,
      email: volEmail,
      phone: volPhone,
      interest,
      experience,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setVolName('');
      setVolEmail('');
      setVolPhone('');
      setInterest('gaushala');
      setExperience('');
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-ink-stone/75 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-surface rounded-xl border border-terracotta/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container border-b border-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-on-surface">Sustainable Livestock & Gaushala Sanctuary</h3>
              <p className="text-sm text-on-surface-variant font-medium">Compassionate Rehabilitation & Conservation of Dry-zone Breeds</p>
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
          {/* Top Banner Image of the actual Gaushala cows */}
          <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner bg-surface-dim relative border border-outline-variant/10 shrink-0">
            <img 
              className="w-full h-full object-cover"
              src={livestockImage}
              alt="Gaushala Livestock bulls and cows"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          {/* Sub-grid: Cow Gallery & Volunteer signup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left side: Interactive cow deck cards */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface border-b border-primary/20 pb-2 mb-3">Meet Our Resident Cows</h4>
                <p className="text-xs text-on-surface-variant mb-4 font-sans leading-relaxed">
                  Every cattle has a name, a health ledger, and a customized nutrition cycle. They roam inside open dry-grass paddocks and sleep under organic thatch covers.
                </p>

                <div className="bg-sand-light/10 border-2 border-primary/10 rounded-xl p-5 relative">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2 py-0.5 bg-secondary-container/30 text-on-secondary-container text-[10px] font-bold rounded uppercase tracking-wider">
                        {cowProfiles[activeCowIdx].breed}
                      </span>
                      <h5 className="font-serif text-2xl font-black text-primary mt-1">{cowProfiles[activeCowIdx].name}</h5>
                      <span className="text-xs font-mono font-medium text-on-surface-variant block mt-0.5">Approx. Age: {cowProfiles[activeCowIdx].age}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-sans font-semibold text-on-surface-variant uppercase tracking-wider">Milk / Biogas Yield</div>
                      <div className="text-base font-bold font-mono text-secondary">{cowProfiles[activeCowIdx].yield}</div>
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant italic mt-4 border-l-2 border-primary/30 pl-3 leading-relaxed">
                    "{cowProfiles[activeCowIdx].story}"
                  </p>

                  {/* Dot sliders to switch active cow */}
                  <div className="flex gap-2 justify-center mt-6">
                    {cowProfiles.map((cow, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setActiveCowIdx(idx)}
                        className={`w-3 h-3 rounded-full transition-all ${idx === activeCowIdx ? 'bg-primary w-6' : 'bg-outline-variant/50'}`}
                        title={cow.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Fodder sponsorship details */}
              <div className="bg-surface-container border border-outline-variant/30 rounded-xl p-4">
                <h5 className="font-semibold text-sm text-on-surface flex items-center gap-1.5 mb-2">
                  <Trees className="w-4 h-4 text-secondary" /> Micro Fodder Circle Sponsorship
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Caring for desert cows in extreme temperatures requires continuous feeds of coarse dry straws (Lana grass), mustard cakes (sweet tonic concentrated cakes), and pure saline hydration water. Let us build a resilient circle. You may sponsor fodder loads during direct checkout panel on this platform.
                </p>
              </div>
            </div>

            {/* Right side: Volunteer Form */}
            <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant/20 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface mb-1 flex items-center gap-2">
                  <Notebook className="w-5 h-5 text-secondary" /> Submit Seva Seeker (Volunteer) Role
                </h4>
                <p className="text-xs text-on-surface-variant mb-4">
                  We look for dedicated souls who want to stay at the barmer campus of the Trust. Standard clean ashram rooms & organic satvik meals are provided fully free for active volunteers. Minimum commitment is 3 days.
                </p>

                {submitted ? (
                  <div className="p-6 bg-leaf-tint text-secondary border border-secondary/20 rounded-lg text-center flex flex-col items-center justify-center space-y-2 py-12">
                    <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
                    <h5 className="font-serif text-lg font-bold">Volunteer Registration Received!</h5>
                    <p className="text-xs text-on-secondary-container max-w-sm">
                      Hare Krishna! The Trust has saved your seeker registration. Our ashram administrator will review your availability dates and contact you via Email/Phone.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        value={volName}
                        onChange={(e) => setVolName(e.target.value)}
                        placeholder="e.g. Anand Vyas"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Email Address *</label>
                        <input 
                          type="email" 
                          required
                          value={volEmail}
                          onChange={(e) => setVolEmail(e.target.value)}
                          placeholder="e.g. anand@gmail.com"
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Mobile Number *</label>
                        <input 
                          type="text" 
                          required
                          value={volPhone}
                          onChange={(e) => setVolPhone(e.target.value)}
                          placeholder="e.g. +91 98241..."
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Volunteering Interest Area *</label>
                      <select 
                        required
                        value={interest}
                        onChange={(e) => setInterest(e.target.value as any)}
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      >
                        <option value="gaushala">Gaushala Cow feeding & Care</option>
                        <option value="plantation">Desert Greenery plantation & Drip Irrigation</option>
                        <option value="kitchen">Annakshetra Kitchen cooking & distribution</option>
                        <option value="elderly">Elders support & Nursing block assistance</option>
                        <option value="general">General NGO administrative logistics</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Experience / Spiritual Inclination (Optional)</label>
                      <textarea 
                        rows={3}
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="Tell us why you want to serve, or details of any previous farming, veterinarian, or eldercare work."
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-2 bg-secondary text-on-secondary font-bold text-sm rounded shadow hover:brightness-110 active:scale-95 transition-all"
                    >
                      Apply for Ashram Stay & Seva
                    </button>
                  </form>
                )}
              </div>

              {volunteers.length > 0 && (
                <div className="mt-4 pt-4 border-t border-outline-variant/30">
                  <div className="text-xs font-semibold uppercase text-on-surface-variant mb-2">Recently Registered Seekers</div>
                  <div className="flex flex-wrap gap-1.5">
                    {volunteers.map((vol, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-secondary-container/20 text-on-secondary-container text-[10px] font-medium border border-secondary/10">
                        {vol.name} ({vol.interest})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick FAQ / safety warning */}
          <div className="bg-sand-light/10 border border-outline-variant/15 p-4 rounded-lg flex gap-3.5">
            <ShieldAlert className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
            <div className="text-xs text-on-surface-variant leading-relaxed">
              <strong>Please Note:</strong> Our Gaushala is a strict safety non-negotiable zone. No cattle whips, rods, or aggressive treatment is allowed. All cows are considered sacred mothers. Volunteers receive proper guidance on cow behavior prior to starting hands-on feeding and stable cleansing activities.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
