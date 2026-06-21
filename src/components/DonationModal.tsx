/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Heart, ShieldCheck, CheckCircle2, Copy, FileText, Award } from 'lucide-react';
import { DonationRecord } from '../types';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDonation: (donation: Omit<DonationRecord, 'id' | 'refId' | 'date'>) => void;
}

export default function DonationModal({ isOpen, onClose, onAddDonation }: DonationModalProps) {
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [amount, setAmount] = useState<number>(2500);
  const [allocation, setAllocation] = useState<DonationRecord['allocation']>('general');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [customVal, setCustomVal] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState<DonationRecord | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'bank'>('online');
  const [utrNumber, setUtrNumber] = useState('');

  if (!isOpen) return null;

  const presets = [
    { title: 'Feed Elders Bundle', value: 1100, desc: 'Fulfill medical checks and dining support for 1 elderly resident for a full month.' },
    { title: 'Fodder Load Circle', value: 2500, desc: 'Fulfill a full day of green clover fodder bundles for the entire Gaushala herd.' },
    { title: 'Solar Energy Battery', value: 5000, desc: 'Settle lithium solar cells to help light the elder block continuously.' },
    { title: 'Supreme Day Seva', value: 11000, desc: 'Complete coverage of breakfast, tea-snacks, and lunch inside the Community Kitchen.' },
  ];

  const handleSelectPreset = (val: number) => {
    setIsCustomAmount(false);
    setAmount(val);
  };

  const handleCustomValChange = (val: string) => {
    setCustomVal(val);
    const num = Number(val);
    if (!isNaN(num)) {
      setAmount(num);
    }
  };

  const generateRefId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'TJT-';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAnonymous && !donorName) return;
    if (amount <= 0) return;
    if (paymentMethod === 'bank' && !utrNumber) return;

    const formattedName = isAnonymous ? 'Anonymous Seva Donor' : donorName;
    const refId = paymentMethod === 'bank' ? `UTR-${utrNumber}` : generateRefId();
    const mockRecord: DonationRecord = {
      id: Math.random().toString(),
      donorName: formattedName,
      email: email || 'jaitejajimanavseva@gmail.com',
      phone,
      amount,
      allocation,
      isAnonymous,
      panNumber: panNumber || undefined,
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
      refId,
      paymentMethod,
      utrNumber: paymentMethod === 'bank' ? utrNumber : undefined,
    };

    onAddDonation(mockRecord);
    setReceipt(mockRecord);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setReceipt(null);
    setDonorName('');
    setEmail('');
    setPhone('');
    setPanNumber('');
    setAmount(2500);
    setIsCustomAmount(false);
    setCustomVal('');
    setUtrNumber('');
    setPaymentMethod('online');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-ink-stone/75 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-surface rounded-xl border border-terracotta/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-on-primary border-b border-white/10">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-marigold-glow fill-marigold-glow" />
            <div>
              <h3 className="font-serif text-2xl font-semibold">Support the Seva Trust Portal</h3>
              <p className="text-xs text-on-primary/80 font-medium">Safe & Verified Donation • Registered 80G NGO</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-primary/85 hover:bg-on-primary/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {submitted && receipt ? (
            /* Successful Receipt rendering */
            <div className="space-y-6">
              <div className="p-5 bg-leaf-tint text-secondary border border-secondary/20 rounded-lg text-center flex flex-col items-center justify-center space-y-2 py-8">
                <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
                <h4 className="font-serif text-xl font-bold">Contribution Successfully Logged!</h4>
                <p className="text-xs text-on-secondary-container max-w-md">
                  Thank you for supporting the Jay Tejaji Manav Seva Trust. {receipt.paymentMethod === 'bank' ? 'Since this is a Direct Bank Transfer, your details are sent to our Barmer ledger desk. Your receipt status is logged below.' : 'A tax deduction receipt draft has been successfully registered.'}
                </p>
              </div>

              {/* Printable Donation Receipt */}
              <div className="border border-outline-variant/30 rounded-xl p-5 bg-surface-container relative select-all">
                <div className="absolute top-2 right-2 text-[8px] font-mono font-bold bg-secondary/15 text-on-secondary-container px-2 py-0.5 rounded flex items-center gap-1 border border-secondary/10">
                  <ShieldCheck className="w-3 h-3 text-secondary" /> TAX BENEFIT 80G EXEMPT
                </div>

                <div className="text-center pb-4 border-b border-outline-variant/30 space-y-1">
                  <div className="font-serif text-xs font-bold text-primary tracking-widest uppercase">JAY TEJAJI MANAV SEVA TRUST</div>
                  <div className="text-[9px] text-on-surface-variant font-medium">COMMUNITY INTEGRATED OFFICE, BARMER, RAJASTHAN</div>
                  <div className="text-[8px] text-on-surface-variant">TRUST DEED NO. Book-4/80G/12A Registered NGO</div>
                </div>

                <div className="py-4 space-y-3">
                  <h5 className="font-serif text-center font-bold text-sm tracking-tight text-on-surface">DONATION RECEIPT CERTIFICATE</h5>
                  
                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs mt-3">
                    <div>
                      <span className="text-on-surface-variant uppercase text-[9px] block">Receipt Date</span>
                      <span className="font-bold font-mono text-on-surface">{receipt.date}</span>
                    </div>

                    <div>
                      <span className="text-on-surface-variant uppercase text-[9px] block">Reference/UTR ID</span>
                      <span className="font-bold font-mono text-on-surface flex items-center gap-1 overflow-x-hidden text-ellipsis whitespace-nowrap">
                        {receipt.refId} <Copy className="w-3.5 h-3.5 text-on-surface-variant cursor-pointer active:scale-90 select-none shrink-0" onClick={() => navigator.clipboard.writeText(receipt.refId)} />
                      </span>
                    </div>

                    <div>
                      <span className="text-on-surface-variant uppercase text-[9px] block">Donor Name</span>
                      <span className="font-serif font-bold text-on-surface uppercase">{receipt.donorName}</span>
                    </div>

                    <div>
                      <span className="text-on-surface-variant uppercase text-[9px] block">PAN Card Number</span>
                      <span className="font-bold font-mono text-on-surface">{receipt.panNumber || 'NOT PROVIDED'}</span>
                    </div>

                    <div>
                      <span className="text-on-surface-variant uppercase text-[9px] block">Fund Allocation</span>
                      <span className="font-bold text-on-surface uppercase tracking-wide text-[10px]">{receipt.allocation}</span>
                    </div>

                    <div>
                      <span className="text-on-surface-variant uppercase text-[9px] block">Receipt Status</span>
                      <span className={`text-[8.5px] uppercase tracking-wider font-mono font-bold px-1.5 py-0.5 rounded border block w-fit ${receipt.paymentMethod === 'bank' ? 'bg-amber-100/80 text-amber-800 border-amber-200' : 'bg-green-100 text-green-800 border-green-200'}`}>
                        {receipt.paymentMethod === 'bank' ? 'Awaiting Bank Audit' : 'Instant Confirmed'}
                      </span>
                    </div>

                    <div className="col-span-2 pt-2 border-t border-dashed border-outline-variant/30 flex justify-between items-center bg-surface-container-low/40 p-2.5 rounded mt-1">
                      <span className="text-on-surface-variant uppercase font-mono text-[9px] block">Total Amount Patented</span>
                      <span className="font-bold text-secondary font-mono text-sm leading-none">₹{receipt.amount.toLocaleString('en-IN')}.00</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-outline-variant/30 pt-3 flex justify-between items-center text-[10px] text-on-surface-variant">
                  <span>Authorized Trustee Signature: <strong className="font-serif font-semibold text-primary">Teja Ram</strong></span>
                  <span className="italic">Printed from AI Studio Server</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => window.print()}
                  className="flex-1 py-2 bg-primary text-on-primary font-bold text-xs rounded hover:brightness-110 transition-all flex items-center justify-center gap-1 select-none"
                >
                  <FileText className="w-3.5 h-3.5" /> Download Tax Receipt PDF
                </button>
                <button 
                  onClick={handleReset}
                  className="py-2 px-4 border border-outline text-on-surface-variant font-semibold text-xs rounded hover:bg-surface-container transition-all"
                >
                  Sponsor More General Seva
                </button>
              </div>
            </div>
          ) : (
            /* Forms Input rendering */
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Payment Method Switch Tabs */}
              <div className="flex border border-outline-variant/20 mb-4 bg-surface-container-low p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('online');
                    // Reset to a standard preset on toggle
                    setAmount(2500);
                    setIsCustomAmount(false);
                  }}
                  className={`flex-1 py-2 px-3 text-center transition-all text-xs font-bold uppercase rounded-md flex items-center justify-center gap-1.5 cursor-pointer select-none ${paymentMethod === 'online' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'}`}
                >
                  <span className="material-symbols-outlined text-sm">payment</span> Online UPI / Card
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('bank');
                    // Set amount to 0 or manual input for bank
                    setAmount(2500);
                    setIsCustomAmount(true);
                  }}
                  className={`flex-grow py-2 px-3 text-center transition-all text-xs font-bold uppercase rounded-md flex items-center justify-center gap-1.5 cursor-pointer select-none ${paymentMethod === 'bank' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'}`}
                >
                  <span className="material-symbols-outlined text-sm">account_balance</span> Direct Bank Transfer
                </button>
              </div>

              {paymentMethod === 'bank' ? (
                /* Bank Transfer Details layout */
                <div className="space-y-4">
                  <div className="bg-sand-light/5 border border-terracotta/20 rounded-xl p-4 md:p-5 space-y-4">
                    <div className="flex items-center gap-2 border-b border-outline-variant/20 pb-2">
                      <span className="material-symbols-outlined text-primary text-lg">account_balance</span>
                      <h4 className="font-serif text-xs font-bold text-on-surface">Official Bank Accounts for Direct Contributions</h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* State Bank of India Account */}
                      <div className="p-3 bg-surface rounded-lg border border-outline-variant/30 relative flex flex-col justify-between">
                        <div className="space-y-2 text-xs text-on-surface">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-bold font-mono text-primary bg-primary/5 px-1.5 py-0.5 rounded">SBI MAIN BRANCH</span>
                            <span className="text-[9px] text-[#0054a6] font-bold">• ACTIVE</span>
                          </div>
                          <div>
                            <span className="text-[8px] text-on-surface-variant uppercase font-mono block">Beneficiary Name</span>
                            <strong className="font-serif text-[11px] block">JAY TEJAJI MANAV SEVA TRUST</strong>
                          </div>
                          <div>
                            <span className="text-[8px] text-on-surface-variant uppercase font-mono block text-left">Account Number</span>
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="font-bold font-mono text-on-surface">41804776899</span>
                              <button 
                                type="button" 
                                onClick={() => {
                                  navigator.clipboard.writeText('41804776899');
                                  alert('Account number copied to clipboard!');
                                }}
                                className="text-[9px] text-secondary hover:underline cursor-pointer flex items-center gap-0.5 font-semibold"
                              >
                                <Copy className="w-2.5 h-2.5" /> Copy
                              </button>
                            </div>
                          </div>
                          <div>
                            <span className="text-[8px] text-on-surface-variant uppercase font-mono block text-left">IFSC Code</span>
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="font-bold font-mono text-on-surface">SBIN0031201</span>
                              <button 
                                type="button" 
                                onClick={() => {
                                  navigator.clipboard.writeText('SBIN0031201');
                                  alert('IFSC code copied to clipboard!');
                                }}
                                className="text-[9px] text-secondary hover:underline cursor-pointer flex items-center gap-0.5 font-semibold"
                              >
                                <Copy className="w-2.5 h-2.5" /> Copy
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* UPI QR & VPA */}
                      <div className="p-3 bg-surface rounded-lg border border-outline-variant/30 flex flex-col justify-between relative">
                        <div className="space-y-2 text-xs text-on-surface">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-bold font-mono text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">BHIM UPI QR</span>
                            <span className="text-[9px] font-mono text-on-surface-variant">SECURE</span>
                          </div>
                          <div>
                            <span className="text-[8px] text-on-surface-variant uppercase font-mono block">Trust VPA ID</span>
                            <div className="flex items-center justify-between mt-0.5">
                              <strong className="font-mono text-[11px] text-indigo-900">jaytejajitrust@sbi</strong>
                              <button 
                                type="button" 
                                onClick={() => {
                                  navigator.clipboard.writeText('jaytejajitrust@sbi');
                                  alert('UPI ID copied to clipboard!');
                                }}
                                className="text-[9px] text-indigo-700 hover:underline cursor-pointer flex items-center gap-0.5 font-semibold"
                              >
                                <Copy className="w-2.5 h-2.5" /> Copy
                              </button>
                            </div>
                          </div>
                          <div className="text-[10px] text-on-surface-variant leading-normal pt-1">
                            Scan or transfer using your preferred UPI app (PhonePe, GPay, Paytm, BHIM, etc.). No extra gateway charges apply.
                          </div>
                        </div>
                        <div className="mt-2.5 p-1 bg-indigo-50 text-indigo-900 rounded text-[9px] text-center font-bold tracking-wide select-none">
                          80G TAX DEDUCTION ELIGIBLE
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Manual Transfer verification input */}
                  <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 space-y-3.5">
                    <div className="text-xs font-bold text-primary uppercase tracking-wide flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-primary" /> Transfer Verification Details
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant uppercase mb-1">Transaction UTR / UPI Ref ID *</label>
                        <input 
                          type="text" 
                          required={paymentMethod === 'bank'}
                          value={utrNumber}
                          onChange={(e) => setUtrNumber(e.target.value.trim().toUpperCase())}
                          placeholder="e.g. 12-digit UTR Number"
                          className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-mono font-bold text-primary"
                        />
                        <span className="text-[9px] text-on-surface-variant block mt-1">Please enter the exact transfer transaction ID to match in our ledger.</span>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant uppercase mb-1">Amount Transferred (INR) *</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-on-surface-variant">₹</span>
                          <input 
                            type="number" 
                            required={paymentMethod === 'bank'}
                            min={1}
                            value={amount || ''}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            placeholder="e.g. 11000"
                            className="w-full pl-7 pr-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-mono font-bold text-secondary"
                          />
                        </div>
                        <span className="text-[9px] text-on-surface-variant block mt-1">Enter the exact amount you completed in your bank app.</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Online Payment presets block */
                <div>
                  <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">Select Donation Amount Presets *</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {presets.map((p) => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() => handleSelectPreset(p.value)}
                        className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${amount === p.value && !isCustomAmount ? 'bg-primary/5 border-primary scale-102 ring-1 ring-primary' : 'bg-surface border-outline-variant/20 hover:border-outline'}`}
                      >
                        <div className="text-xs text-on-surface-variant font-medium whitespace-nowrap">{p.title}</div>
                        <div className="text-lg font-bold font-mono text-secondary mt-1">₹{p.value.toLocaleString('en-IN')}</div>
                      </button>
                    ))}
                  </div>
                  
                  {/* Custom input toggle */}
                  <div className="mt-3">
                    <button 
                      type="button" 
                      onClick={() => { setIsCustomAmount(true); setAmount(0); }}
                      className={`text-xs font-semibold underline underline-offset-4 cursor-pointer ${isCustomAmount ? 'text-primary' : 'text-on-surface-variant'}`}
                    >
                      Enter Custom Contribution Amount
                    </button>

                    {isCustomAmount && (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-base font-bold font-mono text-on-surface-variant">₹</span>
                        <input 
                          type="number" 
                          required={paymentMethod === 'online' && isCustomAmount}
                          value={customVal}
                          onChange={(e) => handleCustomValChange(e.target.value)}
                          placeholder="e.g. 50000"
                          className="w-full max-w-[200px] px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-mono font-bold"
                        />
                        <span className="text-xs text-on-surface-variant font-mono font-medium">INR Tax Deductible (80G)</span>
                      </div>
                    )}
                  </div>

                  {/* Predefined explanation based on amount selected */}
                  {!isCustomAmount && presets.find(p => p.value === amount) && (
                    <div className="p-3 bg-sand-light/10 border border-outline-variant/15 rounded text-xs text-on-surface-variant italic leading-relaxed mt-3">
                      <strong>Impact:</strong> {presets.find(p => p.value === amount)?.desc}
                    </div>
                  )}
                </div>
              )}

              {/* Fund Allocation dropdown */}
              <div>
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1.5">Configure Target Seva Allocation *</label>
                <select 
                  value={allocation}
                  onChange={(e) => setAllocation(e.target.value as any)}
                  className="w-full px-3 py-2 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-medium"
                >
                  <option value="general">General Seva Fund (Allocated where urgency is maximum)</option>
                  <option value="residential">Residential Block (Homeless & Wandering Elders nursing)</option>
                  <option value="kitchen">Annakshetra Kitchen (Nutritious Satvik free meals)</option>
                  <option value="gaushala">Gaushala Cattle Sanctuary (Fodder & Vet surgery)</option>
                  <option value="plantation">Desert Plantation Forestry (Trees, protectors, & drip pipelines)</option>
                </select>
              </div>

              {/* Multi inputs split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase mb-1">Donor Name *</label>
                  <input 
                    type="text" 
                    required={!isAnonymous}
                    disabled={isAnonymous}
                    value={isAnonymous ? 'Anonymous Seva Seeker' : donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Shakuntala Devi"
                    className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none disabled:bg-surface-container font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase mb-1">PAN Card Number (For Tax Exemption)</label>
                  <input 
                    type="text" 
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. ABCDE1234F"
                    maxLength={10}
                    className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-mono tracking-wider font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. devi@gmail.com"
                    className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase mb-1">Mobile Phone (For WhatsApp updates)</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 9876543210"
                    className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/30 rounded focus:border-primary focus:outline-none font-medium text-on-surface"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input 
                  type="checkbox" 
                  id="anonymousCheck" 
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded text-primary focus:ring-primary h-4 w-4 border-outline-variant mt-0.5"
                />
                <label htmlFor="anonymousCheck" className="text-xs text-on-surface-variant cursor-pointer select-none leading-normal">
                  Make my donation anonymous on the public donor scroll wall. (Required tax info remains safe for internal 80G government auditing)
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full py-3 bg-marigold-glow text-on-primary-container font-extrabold text-sm rounded shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
              >
                <Award className="w-4 h-4 fill-on-primary-container shrink-0" /> 
                {paymentMethod === 'bank' ? `Log Direct Bank Transfer Verification (₹${amount ? amount.toLocaleString('en-IN') : '0'})` : `Submit Contribution (₹${amount ? amount.toLocaleString('en-IN') : '0'})`}
              </button>
            </form>
          )}

          {/* Secure gateway alert */}
          <div className="bg-sand-light/10 border border-outline-variant/15 p-3 rounded-lg flex items-center gap-2.5">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <div className="text-[10px] text-on-surface-variant select-none">
              All transactions are secured via high-grade TLS encryption models. The Jay Tejaji Manav Seva Trust strictly conforms to FCRA guidelines & local audits.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
