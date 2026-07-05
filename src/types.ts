/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  jpName: string; // Traditional Japanese name
  description: string;
  price: number;
  category: 'bento' | 'sushi' | 'beverages' | 'desserts';
  image: string;
  dietaryTags: string[]; // e.g., ['Vegan', 'Gluten-Free', 'Chef Special', 'Spicy']
  isPopular?: boolean;
}

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export enum InquiryType {
  TableReservation = 'Table Booking',
  CustomBentoOrder = 'Pre-order Bento',
  EventCatering = 'Event Catering',
  GeneralInquiry = 'General Inquiry',
}

export interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  inquiryType: InquiryType;
  date?: string;
  time?: string;
  guests?: number;
  message: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  source: string; // e.g., 'Google Maps'
}
