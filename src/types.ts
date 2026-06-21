/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VolunteerSignUp {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: 'gaushala' | 'plantation' | 'kitchen' | 'elderly' | 'general';
  experience: string;
  date: string;
}

export interface MealSponsorship {
  id: string;
  sponsorName: string;
  occasion?: string;
  mealType: 'lunch' | 'dinner' | 'full-day';
  date: string;
  amount: number;
  message?: string;
}

export interface TreesSponsorship {
  id: string;
  sponsorName: string;
  treeSpecies: 'Khejri' | 'Rohida' | 'Kair' | 'Neem';
  count: number;
  amount: number;
  date: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  email: string;
  phone?: string;
  amount: number;
  allocation: 'general' | 'residential' | 'kitchen' | 'gaushala' | 'plantation';
  isAnonymous: boolean;
  panNumber?: string;
  date: string;
  refId: string;
  paymentMethod?: 'online' | 'bank';
  utrNumber?: string;
}

export interface ElderReferral {
  id: string;
  elderName: string;
  elderAge: number;
  referredBy: string;
  contactPhone: string;
  conditionDescription: string;
  status: 'pending' | 'reviewing' | 'accepted';
  date: string;
}
