/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Utensils, Calendar, Heart, Award, CheckCircle2, Star } from 'lucide-react';
import { MealSponsorship } from '../types';
// @ts-ignore
import kitchenImage from '../assets/images/regenerated_image_1780476838517.jpg';

interface CommunityKitchenModalProps {
  isOpen: boolean;
  onClose: () => void;
  sponsorships: MealSponsorship[];
  onAddSponsorship: (sponsorship: Omit<MealSponsorship, 'id' | 'amount'>) => void;
}

export default function CommunityKitchenModal({
  isOpen,
  onClose,
  sponsorships,
  onAddSponsorship,
}: CommunityKitchenModalProps) {
  const [sponsorName, setSponsorName] = useState('');
  const [occasion, setOccasion] = useState('');
  const [mealType, setMealType] = useState<'lunch' | 'dinner' | 'full-day'>('lunch');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Cost rules inside the trust:
  // Lunch: ₹3,100 ($42 approx)
  // Dinner/Festive: ₹5,150 ($70 approx)
  // Full day: ₹9,500 ($125 approx)
  const getCost = (type: 'lunch' | 'dinner' | 'full-day'): number => {
    switch (type) {
      case 'lunch': return 3100;
      case 'dinner': return 5150;
      case 'full-day': return 9500;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sponsorName || !date) return;

    onAddSponsorship({
      sponsorName,
      occasion,
      mealType,
      date,
      message,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSponsorName('');
      setOccasion('');
      setMealType('lunch');
      setDate('');
      setMessage('');
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-ink-stone/75 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-surface rounded-xl border border-terracotta/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container border-b border-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-on-surface">Annakshetra: Community Kitchen</h3>
              <p className="text-sm text-on-surface-variant font-medium">Feeding Wandering Pilgrims, Elderly & Children with Respect</p>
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
          {/* Top Banner Image of the actual kitchen */}
          <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner bg-surface-dim relative border border-outline-variant/10 shrink-0">
            <img 
              className="w-full h-full object-cover"
              src={kitchenImage}
              alt="Community Kitchen service"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left side: Information, Menu details & Active sponsor list */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface border-b border-primary/20 pb-2 mb-3">Kitchen Pillars & Satvik Menu</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold text-sm text-on-surface">100% Satvik & Nutritious</h5>
                      <p className="text-xs text-on-surface-variant">Prepared without onion, garlic, or chemical additives. Rich in proteins, fresh lentils, millets, and leafy greens.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold text-sm text-on-surface">State Cattle Milk & Ghee</h5>
                      <p className="text-xs text-on-surface-variant">We source raw milk and premium handcrafted buttermilk/ghee directly from our adjacent <strong>Gaushala</strong> cows.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold text-sm text-on-surface">Hygienic Bio-Energy Cooking</h5>
                      <p className="text-xs text-on-surface-variant">Utilizing clean biogas produced entirely from cattle manure, minimizing firewood burning and protecting local ecology.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample standard Meal Menu card */}
              <div className="bg-sand-light/20 p-4 rounded-lg border border-outline-variant/15 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-primary tracking-wider uppercase">
                  <Star className="w-4 h-4 fill-primary" /> Daily Satvik Thal Sample
                </div>
                <div className="font-serif text-base font-semibold text-on-surface">Traditional Bajra Roti, Dal, Sangri & Ghee</div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Generous hot millet flatbread (Bajura), steamed lentils (Tuur Dal), localized Rajasthani berry stew (Ker Sangri), seasonal green veggie, fresh gaushala buttermilk, and a touch of wheat porridge wheat daliya with jaggery.
                </p>
              </div>

              {/* Active Sponsorship Wall */}
              <div className="space-y-3">
                <h4 className="font-serif text-sm font-bold text-on-surface uppercase tracking-wider text-on-surface-variant">Upcoming Sponsored Meals</h4>
                <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1">
                  {sponsorships.length === 0 ? (
                    <p className="text-xs text-on-surface-variant italic">No sponsored meals listed for this month yet. Sponsor the first meal below!</p>
                  ) : (
                    sponsorships.map((spons) => (
                      <div key={spons.id} className="p-3 bg-surface-container border border-outline-variant/20 rounded flex justify-between items-start gap-3 text-xs">
                        <div>
                          <div className="font-bold text-on-surface flex items-center gap-1">
                            {spons.sponsorName} 
                            {spons.occasion && <span className="font-normal text-on-surface-variant text-[10px]">({spons.occasion})</span>}
                          </div>
                          {spons.message && <p className="text-[10px] text-on-surface-variant italic mt-0.5">"{spons.message}"</p>}
                          <div className="text-[9px] font-mono text-primary mt-1 flex items-center gap-1.5 select-none">
                            <Calendar className="w-3 h-3" /> Scheduled: {spons.date}
                          </div>
                        </div>
                        <div className="text-right whitespace-nowrap">
                          <span className="font-mono font-bold text-secondary">₹{spons.amount.toLocaleString('en-IN')}</span>
                          <div className="text-[8px] uppercase tracking-wider text-on-surface-variant mt-0.5">{spons.mealType}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right side: Meal sponsorship interactive form */}
            <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant/20 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-lg font-bold text-on-surface mb-1 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-terracotta fill-terracotta" /> Sponsor a Satvik Meal
                </h4>
                <p className="text-xs text-on-surface-variant mb-4">
                  Sponsor wholesome meals in honor of someone, a celebration day, or on remembrance as a quiet homage. We generate a commemorative digital placard displayed inside the Trust campus dining hall on that date.
                </p>

                {submitted ? (
                  <div className="p-6 bg-leaf-tint text-secondary border border-secondary/20 rounded-lg text-center flex flex-col items-center justify-center space-y-3 py-14">
                    <Award className="w-16 h-16 text-secondary stroke-[1.5]" />
                    <h5 className="font-serif text-xl font-bold">Meal Sponsorship Registered!</h5>
                    <p className="text-xs text-on-secondary-container max-w-sm">
                      Thank you for sponsoring. Your placard has been drafted and scheduled inside the Annakshetra Campus. A receipts certificate has also been initialized.
                    </p>
                    <div className="border border-secondary/20 p-4 rounded bg-surface w-full mt-2 text-left space-y-1">
                      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider">DINING HALL DEDICATION PLACARD</div>
                      <div className="font-serif text-sm font-bold text-on-surface">TODAY'S SEVA SPONSORED BY</div>
                      <div className="font-serif text-lg font-extrabold text-primary">{sponsorName || 'Donor'}</div>
                      {occasion && <div className="text-xs text-on-surface-variant">On the holy occasion of: <span className="font-semibold text-on-surface">{occasion}</span></div>}
                      {message && <div className="text-[10px] italic text-on-surface-variant mt-1">"{message}"</div>}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={sponsorName}
                        onChange={(e) => setSponsorName(e.target.value)}
                        placeholder="e.g. Ramesh Chandra Sharma"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1 font-sans">Date of Seva *</label>
                        <input 
                          type="date" 
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Occasion / Dedication</label>
                        <input 
                          type="text" 
                          value={occasion}
                          onChange={(e) => setOccasion(e.target.value)}
                          placeholder="e.g. Daughter's Birthday"
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Seva Tier Choice *</label>
                      <div className="grid grid-cols-1 gap-2">
                        <label className={`block p-3 rounded border text-left cursor-pointer transition-colors ${mealType === 'lunch' ? 'bg-primary/5 border-primary' : 'bg-surface border-outline-variant/20'}`}>
                          <input 
                            type="radio" 
                            name="mealOption"
                            checked={mealType === 'lunch'}
                            onChange={() => setMealType('lunch')}
                            className="sr-only"
                          />
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-sm text-on-surface">Saturating Noon Lunch (150+ Guests)</span>
                            <span className="font-mono text-primary font-bold">₹3,100</span>
                          </div>
                          <p className="text-[10px] text-on-surface-variant mt-0.5 leading-relaxed">Full freshly hand-baked flour flatbreads, organic lentils, and local desert vegetable.</p>
                        </label>

                        <label className={`block p-3 rounded border text-left cursor-pointer transition-colors ${mealType === 'dinner' ? 'bg-primary/5 border-primary' : 'bg-surface border-outline-variant/20'}`}>
                          <input 
                            type="radio" 
                            name="mealOption"
                            checked={mealType === 'dinner'}
                            onChange={() => setMealType('dinner')}
                            className="sr-only"
                          />
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-sm text-on-surface">Festive Sandhya Feast (with Churma Ladoo)</span>
                            <span className="font-mono text-primary font-bold">₹5,150</span>
                          </div>
                          <p className="text-[10px] text-on-surface-variant mt-0.5 leading-relaxed">Adds handmade premium organic sugar wheat crumbs sweets (Churma) and rich spicy cottage cheese.</p>
                        </label>

                        <label className={`block p-3 rounded border text-left cursor-pointer transition-colors ${mealType === 'full-day' ? 'bg-primary/5 border-primary' : 'bg-surface border-outline-variant/20'}`}>
                          <input 
                            type="radio" 
                            name="mealOption"
                            checked={mealType === 'full-day'}
                            onChange={() => setMealType('full-day')}
                            className="sr-only"
                          />
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-sm text-on-surface">Full Day Complete Seva (4 full shifts)</span>
                            <span className="font-mono text-primary font-bold">₹9,500</span>
                          </div>
                          <p className="text-[10px] text-on-surface-variant mt-0.5 leading-relaxed">Covers nutritious herbal tea/porridge, satisfying main lunch, afternoon beverage/cookies, and rich supper.</p>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-on-surface-variant uppercase mb-1">Placard Message / Prayer Note (Optional)</label>
                      <input 
                        type="text" 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. Praying for general good health and peace of family"
                        className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-2.5 bg-primary text-on-primary font-bold text-sm rounded shadow hover:brightness-110 active:scale-95 transition-all"
                    >
                      Sponsor This Meal (₹{getCost(mealType).toLocaleString('en-IN')})
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
