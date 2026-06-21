/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Bed, Heart, Star, UserPlus, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { ElderReferral } from '../types';
// @ts-ignore
import residentialImage from '../assets/images/regenerated_image_1780476146835.jpg';

interface ResidentialBlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  referrals: ElderReferral[];
  onAddReferral: (referral: Omit<ElderReferral, 'id' | 'status' | 'date'>) => void;
}

export default function ResidentialBlockModal({
  isOpen,
  onClose,
  referrals,
  onAddReferral,
}: ResidentialBlockModalProps) {
  const [elderName, setElderName] = useState('');
  const [elderAge, setElderAge] = useState<number | ''>('');
  const [referredBy, setReferredBy] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [conditionDescription, setConditionDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!elderName || !elderAge || !referredBy || !contactPhone || !conditionDescription) return;

    onAddReferral({
      elderName,
      elderAge: Number(elderAge),
      referredBy,
      contactPhone,
      conditionDescription,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setElderName('');
      setElderAge('');
      setReferredBy('');
      setContactPhone('');
      setConditionDescription('');
    }, 3000);
  };

  const scheduleTime = [
    { time: '05:30 AM', event: 'Prarthana & Light Yoga', desc: 'Gentle stretching and traditional morning hymns.' },
    { time: '08:00 AM', event: 'Nutritious Breakfast', desc: 'Fresh organic milk from state gaushala and warm satvik daliya.' },
    { time: '10:00 AM', event: 'Medical Check-Up Routine', desc: 'Standard check of blood pressure, blood glucose, and medicine dispersion.' },
    { time: '12:30 PM', event: 'Satvik Lunch', desc: 'Plentiful clean meal in the community kitchen.' },
    { time: '03:00 PM', event: 'Skill sharing / Crafts / Rest', desc: 'Optional light weaving, gardening, or story-telling sessions.' },
    { time: '06:00 PM', event: 'Evening Bhajan Sandhya / Stroll', desc: 'Relaxing walk around the Desert Plantation and community prayer.' },
    { time: '07:30 PM', event: 'Supper & Night Check', desc: 'Warm kitchari, golden turmeric milk, and peaceful rest.' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-ink-stone/75 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-surface rounded-xl border border-terracotta/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container border-b border-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Bed className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-on-surface">Social Care: Residential Block</h3>
              <p className="text-sm text-on-surface-variant font-medium">Safe Haven, Comfort & Dignity for Elderly & Pilgrims</p>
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
          {/* Top Banner Image of the actual block */}
          <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner bg-surface-dim relative border border-outline-variant/10 shrink-0">
            <img 
              className="w-full h-full object-cover"
              src={residentialImage}
              alt="Residential Block Sandstone Facility"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          {/* Quick Stats overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10 flex items-start gap-3">
              <div className="p-2 rounded-full bg-secondary-container/30 text-secondary">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Total Capacity</div>
                <div className="text-xl font-bold font-serif mt-0.5">50 Beds</div>
                <div className="text-xs text-on-surface-variant">Allocated for homeless & single elders</div>
              </div>
            </div>

            <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10 flex items-start gap-3">
              <div className="p-2 rounded-full bg-tertiary-container/20 text-terracotta">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Medical Service</div>
                <div className="text-xl font-bold font-serif mt-0.5">24/7 Support</div>
                <div className="text-xs text-on-surface-variant">On-call country doctor and ambulance</div>
              </div>
            </div>

            <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10 flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary-fixed/50 text-primary">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Core Principles</div>
                <div className="text-xl font-bold font-serif mt-0.5">Satvik & Dignified</div>
                <div className="text-xs text-on-surface-variant">Zero fees, run purely on seva model</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left side: Schedule and Info */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface border-b border-primary/20 pb-2 mb-3">Daily Dweller Schedule</h4>
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin">
                  {scheduleTime.map((item, index) => (
                    <div key={index} className="flex gap-3 items-start border-l-2 border-primary/30 pl-3 py-0.5 hover:border-primary transition-colors">
                      <div className="text-xs font-mono font-medium text-primary whitespace-nowrap pt-0.5">
                        {item.time}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-on-surface">{item.event}</div>
                        <div className="text-xs text-on-surface-variant mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-sand-light/20 p-4 rounded-lg border border-outline-variant/10">
                <h5 className="font-semibold text-primary flex items-center gap-1.5 text-sm mb-2">
                  <ShieldAlert className="w-4 h-4 text-terracotta" /> Admission & Care Standards
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  We prioritize elderly people who have no relatives or community ties, wandering monks, and pilgrims seeking temporary refuge. All housing, nutritious dining, essential medicines, and wellness routines are 100% sponsored by the Trust donors, with strict adherence to high hygiene standards.
                </p>
              </div>
            </div>

            {/* Right side: Refer an Elder form */}
            <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant/20 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface mb-1 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-primary" /> Refer an Elder in Need
                </h4>
                <p className="text-xs text-on-surface-variant mb-4">
                  Know an elderly person in the Barmer region requiring dignified care? Provide details below. Our Trust team conducts physical inquiries within 48 hours.
                </p>

                {submitted ? (
                  <div className="p-6 bg-leaf-tint text-secondary border border-secondary/20 rounded-lg text-center flex flex-col items-center justify-center space-y-2 py-10">
                    <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
                    <h5 className="font-serif text-lg font-bold">Referral Saved!</h5>
                    <p className="text-xs text-on-secondary-container max-w-xs">
                      Successfully registered the referral with our volunteer coordinators. We will contact the referee immediately.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Elder Name *</label>
                      <input 
                        type="text" 
                        required
                        value={elderName}
                        onChange={(e) => setElderName(e.target.value)}
                        placeholder="e.g. Heera Lal ji"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Approx. Age *</label>
                        <input 
                          type="number" 
                          required
                          value={elderAge}
                          onChange={(e) => setElderAge(e.target.value !== '' ? Number(e.target.value) : '')}
                          placeholder="e.g. 72"
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Contact Phone *</label>
                        <input 
                          type="text" 
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="e.g. +91 98765..."
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Your Name (Referred By) *</label>
                      <input 
                        type="text" 
                        required
                        value={referredBy}
                        onChange={(e) => setReferredBy(e.target.value)}
                        placeholder="e.g. Local Neighbor / Volunteer"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Condition & Location *</label>
                      <textarea 
                        required
                        rows={3}
                        value={conditionDescription}
                        onChange={(e) => setConditionDescription(e.target.value)}
                        placeholder="Please describe their living situation, location in Barmer, and physical requirements."
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-2 bg-primary text-on-primary font-bold text-sm rounded shadow hover:brightness-110 active:scale-95 transition-all mt-1"
                    >
                      Submit Referral Case
                    </button>
                  </form>
                )}
              </div>

              {/* Submitted Case Log preview */}
              {referrals.length > 0 && (
                <div className="mt-4 pt-4 border-t border-outline-variant/30">
                  <div className="text-xs font-semibold uppercase text-on-surface-variant mb-2">My Local Referrals Case Log ({referrals.length})</div>
                  <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1">
                    {referrals.map((ref) => (
                      <div key={ref.id} className="p-2 bg-surface border border-outline-variant/20 rounded flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-on-surface">{ref.elderName}</span> <span className="opacity-75">({ref.elderAge}y)</span>
                          <div className="text-[10px] text-on-surface-variant">Submitted by: {ref.referredBy}</div>
                        </div>
                        <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold uppercase tracking-wider">
                          {ref.status}
                        </span>
                      </div>
                    ))}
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
