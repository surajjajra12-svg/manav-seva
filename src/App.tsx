/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  Flame, 
  Utensils, 
  CheckCircle2, 
  Heart, 
  Trees, 
  ArrowRight, 
  Menu, 
  HelpCircle, 
  Briefcase, 
  Calculator, 
  Scale, 
  FileText, 
  Phone, 
  Mail, 
  Star, 
  Award, 
  Info, 
  X,
  ChevronRight
} from 'lucide-react';

// Imports of custom sub-components
import ResidentialBlockModal from './components/ResidentialBlockModal';
import CommunityKitchenModal from './components/CommunityKitchenModal';
import LivestockCenterModal from './components/LivestockCenterModal';
import DesertPlantationModal from './components/DesertPlantationModal';
import DonationModal from './components/DonationModal';
// @ts-ignore
import residentialImage from './assets/images/regenerated_image_1780476146835.jpg';
// @ts-ignore
import kitchenImage from './assets/images/regenerated_image_1780476838517.jpg';
// @ts-ignore
import livestockImage from './assets/images/regenerated_image_1780476841828.jpg';
// @ts-ignore
import plantationImage from './assets/images/regenerated_image_1780477073202.jpg';
// @ts-ignore
import presidentImage from './assets/images/regenerated_image_1780477689956.jpg';

import { 
  VolunteerSignUp, 
  MealSponsorship, 
  TreesSponsorship, 
  DonationRecord, 
  ElderReferral 
} from './types';

export default function App() {
  // Tabs State
  const [activeTab, setActiveTab] = useState<'initiatives' | 'about' | 'csr'>('initiatives');
  
  // Mobile Navigation toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core Reactive States (Local Simulated Repositories)
  const [referrals, setReferrals] = useState<ElderReferral[]>([
    {
      id: 'ref-1',
      elderName: 'Chunilal ji Vyas',
      elderAge: 79,
      referredBy: 'Ram Dev Jaisal',
      contactPhone: '+91 98241XXXXX',
      conditionDescription: 'Homeless elder seeking shelter after family migration from dryness.',
      status: 'reviewing',
      date: '03-Jun-2026',
    },
  ]);

  const [sponsorships, setSponsorships] = useState<MealSponsorship[]>([
    {
      id: 'spons-1',
      sponsorName: 'The Marwar Clay Corporation',
      occasion: 'Annual Foundation Remembrance Day',
      mealType: 'full-day',
      date: '05-Jun-2026',
      amount: 9500,
      message: 'May all beings be feed in peace.',
    },
    {
      id: 'spons-2',
      sponsorName: 'Sushila Devi Sharma',
      occasion: 'Grandson Birthday',
      mealType: 'lunch',
      date: '07-Jun-2026',
      amount: 3100,
      message: 'Blessings for a sweet, nutritious satvik day.',
    }
  ]);

  const [plantations, setPlantations] = useState<TreesSponsorship[]>([
    {
      id: 'plant-1',
      sponsorName: 'Thar Green Power Ltd',
      treeSpecies: 'Khejri',
      count: 20,
      amount: 10000,
      date: '01-Jun-2026'
    }
  ]);

  const [donations, setDonations] = useState<DonationRecord[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerSignUp[]>([]);

  // Modals Open/Close States
  const [isResidentOpen, setIsResidentOpen] = useState(false);
  const [isKitchenOpen, setIsKitchenOpen] = useState(false);
  const [isLivestockOpen, setIsLivestockOpen] = useState(false);
  const [isPlantationOpen, setIsPlantationOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  // Simple State Mutators
  const handleAddReferral = (newRef: Omit<ElderReferral, 'id' | 'status' | 'date'>) => {
    const formattedRef: ElderReferral = {
      ...newRef,
      id: `ref-${Math.random().toString().substr(2, 5)}`,
      status: 'pending',
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setReferrals(prev => [formattedRef, ...prev]);
  };

  const handleAddSponsorship = (newSpons: Omit<MealSponsorship, 'id' | 'amount'>) => {
    const getCost = (type: 'lunch' | 'dinner' | 'full-day'): number => {
      switch (type) {
        case 'lunch': return 3100;
        case 'dinner': return 5150;
        case 'full-day': return 9500;
      }
    };
    const formattedSpons: MealSponsorship = {
      ...newSpons,
      id: `spons-${Math.random().toString().substr(2, 5)}`,
      amount: getCost(newSpons.mealType),
    };
    setSponsorships(prev => [formattedSpons, ...prev]);
  };

  const handleAddPlantation = (newPlant: Omit<TreesSponsorship, 'id' | 'amount' | 'date'>) => {
    const formattedPlant: TreesSponsorship = {
      ...newPlant,
      id: `plant-${Math.random().toString().substr(2, 5)}`,
      amount: newPlant.count * 500,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setPlantations(prev => [formattedPlant, ...prev]);
  };

  const handleAddDonation = (newDonation: Omit<DonationRecord, 'id' | 'refId' | 'date'>) => {
    const refId = `TJT-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
    const formattedDon: DonationRecord = {
      ...newDonation,
      id: Math.random().toString(),
      refId,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
    setDonations(prev => [formattedDon, ...prev]);
  };

  const handleAddVolunteer = (newVol: Omit<VolunteerSignUp, 'id' | 'date'>) => {
    const formattedVol: VolunteerSignUp = {
      ...newVol,
      id: Math.random().toString(),
      date: new Date().toLocaleDateString('en-IN'),
    };
    setVolunteers(prev => [formattedVol, ...prev]);
  };

  // Tax Exemption Calculator State (located inside About Tab)
  const [taxIncome, setTaxIncome] = useState<number | ''>('500000');
  const [taxDonation, setTaxDonation] = useState<number | ''>('10000');
  const [calculatedRebate, setCalculatedRebate] = useState<number | null>(null);

  const calculateTaxRebate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taxDonation) return;
    // Under Section 80G in India, 50% of the donation amount is exempted from taxable income
    const eligibleAmount = Number(taxDonation) * 0.5;
    // Assume a nominal marginal slab tax bracket of 20% + 4% cess = 20.8% effective savings
    const nominalSavings = eligibleAmount * 0.208;
    setCalculatedRebate(nominalSavings);
  };

  const trustHighlights = [
    { label: '80G Registered', desc: 'Secure 50% Income Tax rebates on donations under Indian section laws (Registration NO. TJT/80G/08-Barmer).' },
    { label: '12A Verified', desc: 'Sustained tax-exempt operations under NGO parameters for direct, zero-overhead seva flows.' },
    { label: 'Transparency Score 100%', desc: 'Readily auditable transactions on our digital portal ledger. General public audits welcome.' },
  ];

  // CSR Partner contact form state
  const [csrCompany, setCsrCompany] = useState('');
  const [csrContact, setCsrContact] = useState('');
  const [csrPhone, setCsrPhone] = useState('');
  const [csrFocus, setCsrFocus] = useState('Eldercare Infrastructure');
  const [csrInquiryDone, setCsrInquiryDone] = useState(false);

  const handleCsrSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csrCompany || !csrContact || !csrPhone) return;
    setCsrInquiryDone(true);
    setTimeout(() => {
      setCsrInquiryDone(false);
      setCsrCompany('');
      setCsrContact('');
      setCsrPhone('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-marigold-glow/30 flex flex-col justify-between scroll-smooth">
      
      {/* Top Banner/Header */}
      <header className="w-full sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-terracotta/10">
        <nav className="flex justify-between items-center px-6 md:px-12 py-3 max-w-[1240px] mx-auto">
          <div 
            onClick={() => { setActiveTab('initiatives'); }} 
            className="font-serif text-lg md:text-xl text-primary font-extrabold tracking-tight cursor-pointer"
          >
            Jay Tejaji Manav Seva Trust
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm lg:gap-8">
            <button 
              onClick={() => { setActiveTab('initiatives'); }}
              className={`font-semibold transition-all cursor-pointer ${activeTab === 'initiatives' ? 'text-primary border-b-2 border-primary pb-1 font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Initiatives
            </button>
            
            <button 
              onClick={() => { setActiveTab('about'); }}
              className={`font-semibold transition-all cursor-pointer ${activeTab === 'about' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
            >
              About Us/Trust
            </button>
            
            <button 
              onClick={() => { setActiveTab('csr'); }}
              className={`font-semibold transition-all cursor-pointer ${activeTab === 'csr' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
            >
              CSR Partners
            </button>

            <button 
              onClick={() => setIsDonateOpen(true)}
              className="bg-marigold-glow text-on-primary-container px-5 py-2 rounded-lg font-bold hover:brightness-95 transition-all text-xs lg:text-sm tracking-wider uppercase select-none cursor-pointer"
            >
              Donate
            </button>
          </div>

          {/* Mobile navigation Menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-on-surface-variant"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>

        {/* Mobile menu block */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface py-3 border-t border-terracotta/15 flex flex-col gap-3 px-6 animate-fade-in text-sm border-b border-terracotta/10">
            <button 
              onClick={() => { setActiveTab('initiatives'); setMobileMenuOpen(false); }}
              className={`text-left font-semibold ${activeTab === 'initiatives' ? 'text-primary' : 'text-on-surface-variant'}`}
            >
              Initiatives
            </button>
            <button 
              onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }}
              className={`text-left font-semibold ${activeTab === 'about' ? 'text-primary' : 'text-on-surface-variant'}`}
            >
              About Us/Trust
            </button>
            <button 
              onClick={() => { setActiveTab('csr'); setMobileMenuOpen(false); }}
              className={`text-left font-semibold ${activeTab === 'csr' ? 'text-primary' : 'text-on-surface-variant'}`}
            >
              CSR Partners
            </button>
            <button 
              onClick={() => { setIsDonateOpen(true); setMobileMenuOpen(false); }}
              className="bg-marigold-glow text-on-primary-container py-2 rounded font-bold text-center w-full mt-1"
            >
              Donate
            </button>
          </div>
        )}
      </header>

      {/* Main Page Area */}
      <main className="relative flex-grow overflow-hidden pb-12">
        {/* Background Organic Dot Netting */}
        <div className="absolute inset-0 organic-pattern pointer-events-none" />

        {/* ----------------- TAB 1: INITIATIVES (MAIN LANDING PAGE) ----------------- */}
        {activeTab === 'initiatives' && (
          <div className="space-y-16">
            
            {/* Hero Banner text block */}
            <section className="relative pt-12 pb-14 px-6 md:px-12 max-w-[1240px] mx-auto text-center space-y-4">
              <span className="inline-block px-4 py-1.5 bg-leaf-tint text-secondary rounded-full font-bold text-xs tracking-wider uppercase mb-2">
                MANAV SEVA MISSION
              </span>
              <h1 className="font-serif text-3xl md:text-5xl font-black text-on-surface max-w-4xl mx-auto leading-tight">
                Sustainable Community Development in Rajasthan
              </h1>
              <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
                Our holistic ecosystem combines traditional Rajasthani values with modern sustainability to serve pilgrims, the elderly, and our sacred environment.
              </p>
            </section>

            {/* Bento Grid layout matching picture perfectly */}
            <section className="px-6 md:px-12 max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                
                {/* 1. Residential Block (Full Width Card, top row) */}
                <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 group bg-surface-container-lowest rounded-xl border border-terracotta/10 overflow-hidden card-hover">
                  <div className="relative bg-surface-dim overflow-hidden min-h-[300px] md:min-h-[auto]">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                      src={residentialImage}
                      alt="Residential Block building"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-terracotta mb-2 font-bold tracking-wider text-xs">
                        <MapPin className="w-3.5 h-3.5 shrink-0" /> SOCIAL CARE
                      </div>
                      <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 text-on-surface">Residential Block</h2>
                      <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6">
                        A dedicated 50-bed capacity facility designed with accessibility and dignity in mind. We provide a safe haven for wandering pilgrims and a supportive home for the elderly who lack community care, ensuring no one is left alone in their golden years.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant/10 pt-4">
                      <div className="flex items-center gap-4 text-xs font-semibold text-on-surface-variant">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">bed</span> 50 Beds</span>
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">medical_services</span> On-call Care</span>
                      </div>
                      <button 
                        onClick={() => setIsResidentOpen(true)}
                        className="flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider hover:underline group cursor-pointer"
                      >
                        Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3. Community Kitchen (Medium, lower left) */}
                <div className="md:col-span-6 bg-surface-container-lowest rounded-xl border border-terracotta/10 overflow-hidden card-hover flex flex-col justify-between">
                  <div className="aspect-[5/3] w-full overflow-hidden bg-surface-dim">
                    <img 
                      className="w-full h-full object-cover animate-fade-in"
                      src={kitchenImage}
                      alt="Stainless steel Community Kitchen"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-primary mb-2 font-bold tracking-wider text-xs">
                        <Utensils className="w-3.5 h-3.5 shrink-0" /> ANNAKSHETRA
                      </div>
                      <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 text-on-surface">Community Kitchen</h2>
                      <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                        Providing nutritious, satvik meals to 150+ persons per meal. Our Annakshetra ensures that every pilgrim and resident is nourished with respect.
                      </p>
                    </div>
                    <button 
                      onClick={() => setIsKitchenOpen(true)}
                      className="self-start border border-primary text-primary px-5 py-2.5 rounded-lg font-bold text-xs tracking-wider uppercase hover:bg-primary hover:text-on-primary transition-all shadow-sm select-none cursor-pointer"
                    >
                      Support a Meal
                    </button>
                  </div>
                </div>

                {/* 4. Sustainable Livestock Center (Medium, lower right) */}
                <div className="md:col-span-6 bg-surface-container-lowest rounded-xl border border-terracotta/10 overflow-hidden card-hover flex flex-col justify-between">
                  <div className="aspect-[5/3] w-full overflow-hidden bg-surface-dim">
                    <img 
                      className="w-full h-full object-cover animate-fade-in"
                      src={livestockImage}
                      alt="State livestock cows shelter"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-secondary mb-2 font-bold tracking-wider text-xs">
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span> GAUSHALA
                      </div>
                      <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 text-on-surface">Sustainable Livestock Center</h2>
                      <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                        Home to 30-50 indigenous cattle. We focus on ethical care, providing a sanctuary while utilizing traditional wisdom to maintain herd health and productivity.
                      </p>
                    </div>
                    <button 
                      onClick={() => setIsLivestockOpen(true)}
                      className="self-start border border-secondary text-secondary px-5 py-2.5 rounded-lg font-bold text-xs tracking-wider uppercase hover:bg-secondary hover:text-on-primary transition-all shadow-sm select-none cursor-pointer"
                    >
                      Volunteer
                    </button>
                  </div>
                </div>

                {/* 5. Organic Farming (Full Width Bottom row) */}
                <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 bg-surface-container-high rounded-xl overflow-hidden border border-terracotta/5 card-hover">
                  <div className="p-8 md:p-12 flex flex-col justify-center space-y-4">
                    <div className="flex items-center gap-1.5 text-terracotta font-bold tracking-wider text-xs select-none">
                      <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span> KNOWLEDGE HUB
                    </div>
                    <h2 className="font-serif text-2xl md:text-3.5xl font-bold text-on-surface leading-tight">
                      Desert Plantation & Greening
                    </h2>
                    <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                      Planting 150+ native trees in the arid Barmer region to combat desertification and restore local ecosystems. We leverage traditional knowledge alongside sustainable water management to ensure high survival rates in harsh conditions.
                    </p>

                    <ul className="space-y-2 pt-2 pb-4">
                      <li className="flex items-start gap-2.5 text-xs md:text-sm text-on-surface-variant">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>Target of 150+ native desert trees</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-xs md:text-sm text-on-surface-variant">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>Drip irrigation for water conservation</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-xs md:text-sm text-on-surface-variant">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>Community-led maintenance and growth</span>
                      </li>
                    </ul>

                    <button 
                      onClick={() => setIsPlantationOpen(true)}
                      className="self-start bg-terracotta text-on-primary px-6 py-2.5 rounded-lg font-bold text-xs tracking-wider uppercase shadow hover:brightness-105 transition-all select-none cursor-pointer"
                    >
                      Support Our Plantation
                    </button>
                  </div>

                  <div className="relative bg-outline/20 overflow-hidden min-h-[250px] md:min-h-[auto]">
                    <img 
                      className="w-full h-full object-cover"
                      src={plantationImage}
                      alt="Saplings grid desert sand"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-surface-container-high/20 to-transparent" />
                  </div>
                </div>

              </div>
            </section>

            {/* Donation CTA Bottom section */}
            <section className="bg-surface-container py-16 text-center px-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-on-surface">Support Our Integrated Model</h3>
                <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                  Your contributions power this sustainable cycle. From providing a hot meal to supporting critical community care infrastructure, every bit helps build a resilient community.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <button 
                    onClick={() => setIsDonateOpen(true)}
                    className="bg-marigold-glow text-on-primary-container px-8 py-3.5 rounded-lg font-bold hover:brightness-95 transition-all text-sm tracking-wider uppercase shadow-md select-none cursor-pointer"
                  >
                    Donate Now
                  </button>
                  <button 
                    onClick={() => { setActiveTab('csr'); }}
                    className="bg-on-primary text-primary border border-primary px-8 py-3.5 rounded-lg font-bold hover:bg-primary/5 transition-all text-sm tracking-wider uppercase select-none cursor-pointer"
                  >
                    Partner With Us
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ----------------- TAB 2: ABOUT US (TRUST DETAIL ARCHITECTURE) ----------------- */}
        {activeTab === 'about' && (
          <div className="max-w-[1000px] mx-auto px-6 md:px-12 pt-10 space-y-12">
            
            {/* Header intro */}
            <div className="text-center space-y-4">
              <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-on-surface">About Jay Tejaji Manav Seva Trust</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-sm leading-relaxed font-sans">
                A registered, tax-exempt 80G/12A Non-Governmental Organization acting in the heart of rural Barmer region, Rajasthan, India.
              </p>
            </div>

            {/* Grid Split */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: History & President message */}
              <div className="md:col-span-7 space-y-8">
                
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-terracotta/10 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    {/* President Image Frame */}
                    <div className="w-full sm:w-[150px] md:w-[180px] shrink-0 mx-auto sm:mx-0">
                      <div className="relative rounded-lg overflow-hidden border border-terracotta/15 aspect-[4/5] bg-surface-dim shadow-sm group/pres">
                        <img 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/pres:scale-105" 
                          src={presidentImage} 
                          alt="Teja Ram, Founder President"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-2 text-white z-10 pointer-events-none">
                          <p className="text-[9px] uppercase tracking-widest text-[#FFF7ED] font-bold font-mono">ESTD 2018</p>
                          <p className="text-xs font-serif font-bold text-white">Teja Ram Ji</p>
                        </div>
                      </div>
                    </div>

                    {/* Message Content */}
                    <div className="flex-grow space-y-4">
                      <h3 className="font-serif text-xl font-bold text-primary">Founder President's Message</h3>
                      <div className="italic text-on-surface-variant text-sm leading-relaxed space-y-3">
                        <p>
                          "The golden sand plains representing Barmer hold legendary warmth, yet rural isolation and sudden climatic fluctuations pose grave challenges for elderly widows, dry livestock herds, and young farmers. We believe true progress cannot be built on handouts—it must rise from nested circular cycles."
                        </p>
                        <p>
                          "Our team conducts zero-overhead physical services because every rupee sponsored goes immediately into buying fodder, welding metal tree shields, or sourcing clean Satvik kitchen grains. We welcome you to experience our ashram directly."
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/20 flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-on-surface font-semibold block uppercase">Teja Ram</strong>
                      <span className="text-on-surface-variant font-mono text-[10px]">Founder President & Trustee</span>
                    </div>
                    <span className="font-semibold text-secondary bg-leaf-tint px-2.5 py-1 rounded">Barmer, Rajasthan</span>
                  </div>
                </div>

                {/* Grid of Highlight Certifications */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {trustHighlights.map((hl, idx) => (
                    <div key={idx} className="bg-surface-container p-4 rounded-lg border border-outline-variant/15 space-y-1.5">
                      <h4 className="font-bold text-secondary text-xs uppercase tracking-wider">{hl.label}</h4>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed">{hl.desc}</p>
                    </div>
                  ))}
                </div>

              </div>

              {/* Right Column: Interactive TAX DEDUCTION CALCULATOR */}
              <div className="md:col-span-5 bg-surface-container-low border border-primary/20 rounded-xl p-5 md:p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  <h3 className="font-serif text-lg font-bold text-on-surface">Interactive Section 80G Calculator</h3>
                </div>
                <p className="text-[11px] text-on-surface-variant leading-relaxed font-sans">
                  The Trust is registered under <strong>Section 80G of the Indian Income Tax Act</strong>. Donors receive 50% taxable income exclusions. Calculate your estimated marginal rebate savings below.
                </p>

                <form onSubmit={calculateTaxRebate} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Your Est. Annual Taxable Income (INR) *</label>
                    <input 
                      type="number" 
                      required
                      value={taxIncome}
                      onChange={(e) => setTaxIncome(e.target.value !== '' ? Number(e.target.value) : '')}
                      className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Proposed Seva Donation (INR) *</label>
                    <input 
                      type="number" 
                      required
                      value={taxDonation}
                      onChange={(e) => setTaxDonation(e.target.value !== '' ? Number(e.target.value) : '')}
                      className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-mono font-bold text-secondary"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-2 bg-primary text-on-primary font-bold text-xs rounded shadow uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                  >
                    Enact Calculations
                  </button>
                </form>

                {calculatedRebate !== null && (
                  <div className="border border-secondary/20 bg-leaf-tint/50 p-4 rounded-lg space-y-2 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-on-secondary-container">ESTIMATED DIRECT SAVINGS</div>
                    <div className="text-2xl font-mono font-extrabold text-secondary">₹{calculatedRebate.toLocaleString('en-IN')}</div>
                    <p className="text-[10px] text-on-surface-variant leading-tight">
                      Your net tax-liability declines by approximately this amount under typical India marginal brackets (20.8% coverage).
                    </p>
                  </div>
                )}
              </div>

            </div>

            {/* Bottom block: Legal docs */}
            <div className="border-t border-outline-variant/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-on-surface-variant select-none">
              <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-terracotta" /> Run on 100% voluntary transparency models</span>
              <div className="flex gap-4">
                <a href="#initiatives" className="hover:underline">NGO Darpan ID: RJ/2024/041</a>
                <span className="opacity-50">|</span>
                <a href="#initiatives" className="hover:underline">FCRA Status: Local Sponsers Only</a>
              </div>
            </div>

          </div>
        )}

        {/* ----------------- TAB 3: CSR PARTNERS (CORPORATE OUTCOMES) ----------------- */}
        {activeTab === 'csr' && (
          <div className="max-w-[1000px] mx-auto px-6 md:px-12 pt-10 space-y-12">
            
            {/* Header intro */}
            <div className="text-center space-y-4">
              <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-on-surface">Corporate CSR & Social Impact</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-sm leading-relaxed font-sans">
                Aligning your company with verified sustainable developmental targets (SDG goals) under Section 135 rules.
              </p>
            </div>

            {/* SDG Framework List card */}
            <div className="bg-surface-container-high p-6 rounded-xl border border-terracotta/5 space-y-5">
              <h3 className="font-serif text-lg font-bold text-on-surface border-b border-primary/20 pb-2 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" /> Supported SDG Goals for CSR Allocation
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-outline-variant/20 p-4 bg-surface rounded-lg">
                  <div className="text-base font-bold font-mono text-primary flex items-center gap-1">SDG 15 <Trees className="w-4 h-4" /></div>
                  <h4 className="text-xs font-semibold text-on-surface mt-1">Life on Land & Forestry</h4>
                  <p className="text-[10px] text-on-surface-variant mt-1">Directly combatting the Thar sand dune creep with sub-surface drip-fed Khejri forests.</p>
                </div>

                <div className="border border-outline-variant/20 p-4 bg-surface rounded-lg">
                  <div className="text-base font-bold font-mono text-primary flex items-center gap-1">SDG 2 <Utensils className="w-4 h-4" /></div>
                  <h4 className="text-xs font-semibold text-on-surface mt-1">Zero Hunger</h4>
                  <p className="text-[10px] text-on-surface-variant mt-1 font-sans">Annakshetra Kitchen supplies free hot Satvik whole nutrients feeds daily to travelers.</p>
                </div>

                <div className="border border-outline-variant/20 p-4 bg-surface rounded-lg">
                  <div className="text-base font-bold font-mono text-primary flex items-center gap-1">SDG 10 <Heart className="w-4 h-4" /></div>
                  <h4 className="text-xs font-semibold text-on-surface mt-1">Reduced Inequalities</h4>
                  <p className="text-[10px] text-on-surface-variant mt-1">Our nursing Residential Block houses destitute elderly people lacking relatives or income.</p>
                </div>
              </div>
            </div>

            {/* Split Inquiry & Info */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              <div className="md:col-span-7 space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-on-surface mb-2">Our Corporate Collaboration Framework</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    We invite companies in the agriculture, mining, hospitality, and tech sectors to sponsor unified blocks. Sponsoring organizations receive complete audit dashboards, site physical guest access rooms, quarterly water metrics reports, and name plates featured prominently in our desert campus.
                  </p>
                </div>

                {/* Simulated partner logos or names list */}
                <div className="bg-sand-light/10 border border-outline-variant/15 p-4 rounded-xl">
                  <h5 className="font-semibold text-xs text-on-surface-variant uppercase tracking-wider mb-3">Distinguished CSR Sponsers</h5>
                  <div className="flex flex-wrap gap-2.5">
                    <span className="px-3 py-1 font-mono font-bold text-[10px] uppercase text-on-surface-variant bg-surface border border-outline-variant/20 rounded">● THAR INTEGRATED VENTURES</span>
                    <span className="px-3 py-1 font-mono font-bold text-[10px] uppercase text-on-surface-variant bg-surface border border-outline-variant/20 rounded">● RAJASTHAN MINERAL CO.</span>
                    <span className="px-3 py-1 font-mono font-bold text-[10px] uppercase text-on-surface-variant bg-surface border border-outline-variant/20 rounded">● BARMER AGRI POWER SERVICES</span>
                    <span className="px-3 py-1 font-mono font-bold text-[10px] uppercase text-on-surface-variant bg-surface border border-outline-variant/20 rounded">● SHARMA CERAMICS</span>
                  </div>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="md:col-span-5 bg-surface-container-low border border-outline-variant/30 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-secondary" />
                  <h3 className="font-serif text-lg font-bold text-on-surface mt-0.5">CSR Strategic Contact Inquiry</h3>
                </div>
                <p className="text-[11px] text-on-surface-variant font-sans leading-relaxed">
                  Reach out to schedule a physical audit, request official compliance certifications, or discuss custom project funding goals.
                </p>

                {csrInquiryDone ? (
                  <div className="p-5 bg-leaf-tint text-secondary border border-secondary/20 rounded-lg text-center flex flex-col items-center justify-center space-y-2 py-8">
                    <CheckCircle2 className="w-10 h-10 stroke-[2] text-secondary" />
                    <h5 className="font-serif text-base font-bold">Inquiry Transmitted!</h5>
                    <p className="text-[10px] text-on-secondary-container">
                      Our Trustee Team led by Teja Ram will contact your representative within 24 hours. Compliance sheets will be shared.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleCsrSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Company / Organization *</label>
                      <input 
                        type="text" 
                        required
                        value={csrCompany}
                        onChange={(e) => setCsrCompany(e.target.value)}
                        placeholder="e.g. Marwar Power Corp"
                        className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Point of Contact Name *</label>
                      <input 
                        type="text" 
                        required
                        value={csrContact}
                        onChange={(e) => setCsrContact(e.target.value)}
                        placeholder="e.g. Sanjay Vyas"
                        className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Representative Phone No. *</label>
                      <input 
                        type="text" 
                        required
                        value={csrPhone}
                        onChange={(e) => setCsrPhone(e.target.value)}
                        placeholder="e.g. +91 9824XXXXXX"
                        className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Target Seva Framework *</label>
                      <select 
                        value={csrFocus}
                        onChange={(e) => setCsrFocus(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant/30 rounded focus:border-secondary focus:outline-none font-medium"
                      >
                        <option value="Eldercare Infrastructure">Eldercare (Residential Block Nursing expansion)</option>
                        <option value="Forestry & Water">Desert Plantation (Trees drip installation)</option>
                        <option value="Annakshetra Supply chain">Annakshetra Kitchen grain supply supply circles</option>
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-2.5 bg-secondary text-on-secondary font-bold text-xs rounded shadow uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all select-none cursor-pointer"
                    >
                      Connect Corporate Team
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Modern, beautifully detailed footer matching design style */}
      <footer className="bg-surface-container-highest dark:bg-inverse-surface border-t border-outline-variant/20 w-full font-sans">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-12 py-10 max-w-[1200px] mx-auto text-on-surface">
          
          <div className="space-y-3">
            <div className="font-serif text-lg font-bold">Jay Tejaji Trust</div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans max-w-sm">
              Building a sustainable, compassionate future for the Barmer region through traditional values and modern innovation.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-sm tracking-tight text-on-surface mb-1">Organization Details</h4>
            <span className="text-xs text-on-surface-variant">President Trustee: <strong>Teja Ram</strong></span>
            <span className="text-xs text-on-surface-variant flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 shrink-0" /> jaitejajimanavseva@gmail.com
            </span>
            <span className="text-xs text-on-surface-variant flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 shrink-0" /> +91 98241 56348
            </span>
            <button 
              onClick={() => { setActiveTab('about'); }}
              className="text-primary font-semibold text-xs text-left hover:underline block mt-1"
            >
              Legal & Registration Documents
            </button>
          </div>

          <div className="flex flex-col gap-2 justify-between">
            <div>
              <h4 className="font-bold text-sm tracking-tight text-on-surface mb-1 font-sans">NGO Compliance Registries</h4>
              <span className="text-xs text-on-surface-variant block">80G Certificate: <strong>ACT-TJT/80G-REV-2</strong></span>
              <span className="text-xs text-on-surface-variant block">12A Certificate: <strong>REG-12A-BMR/4491</strong></span>
            </div>

            <div className="pt-2 border-t border-outline-variant/20 text-[10px] text-on-surface-variant leading-normal">
              © 2026 Jay Tejaji Manav Seva Trust. Registered 80G/12A NGO. Barmer, Rajasthan. All rights reserved.
            </div>
          </div>

        </div>
      </footer>

      {/* ----------------- CORE MODALS TREE INITIALIZATION ----------------- */}
      <ResidentialBlockModal 
        isOpen={isResidentOpen}
        onClose={() => setIsResidentOpen(false)}
        referrals={referrals}
        onAddReferral={handleAddReferral}
      />

      <CommunityKitchenModal 
        isOpen={isKitchenOpen}
        onClose={() => setIsKitchenOpen(false)}
        sponsorships={sponsorships}
        onAddSponsorship={handleAddSponsorship}
      />

      <LivestockCenterModal 
        isOpen={isLivestockOpen}
        onClose={() => setIsLivestockOpen(false)}
        volunteers={volunteers}
        onAddVolunteer={handleAddVolunteer}
      />

      <DesertPlantationModal 
        isOpen={isPlantationOpen}
        onClose={() => setIsPlantationOpen(false)}
        plantations={plantations}
        onAddPlantation={handleAddPlantation}
      />

      <DonationModal 
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
        onAddDonation={handleAddDonation}
      />

    </div>
  );
}
