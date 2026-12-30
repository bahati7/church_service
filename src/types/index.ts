export type MinistrySlug =
  | 'youth'
  | 'worship'
  | 'women'
  | 'men'
  | 'outreach'
  | 'children';

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  speakerRole: string;
  series: string;
  topic: string;
  date: string; // ISO YYYY-MM-DD
  duration: string;
  scripture: string;
  youtubeUrl: string;
  youtubeId: string;
  thumbnail: string;
  summary: string;
  keyTakeaways: string[];
  studyNotes: string[];
  reflectionQuestions: string[];
  isFeatured?: boolean;
  isUserAdded?: boolean;
}

export type EventCategory =
  | 'Sunday Service'
  | 'Worship Night'
  | 'Youth Hangout'
  | 'Outreach'
  | 'Conference';

export interface ChurchEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string; // ISO YYYY-MM-DD
  time: string;
  endTime?: string;
  location: string;
  address: string;
  neighborhood: string;
  image: string;
  description: string;
  highlights: string[];
  spotsTotal: number;
  spotsTaken: number;
  isFree: boolean;
  isFeatured?: boolean;
  isUserAdded?: boolean;
}

export interface EventRsvp {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  guests: number;
  note?: string;
  createdAt: string;
}

export type MediaCategory =
  | 'Worship'
  | 'Community'
  | 'Outreach'
  | 'Youth'
  | 'Recap Reels';

export interface MediaItem {
  id: string;
  title: string;
  caption: string;
  category: MediaCategory;
  date: string;
  photographer: string;
  image: string;
  type: 'photo' | 'reel';
  youtubeId?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
  isUserAdded?: boolean;
}

export interface Ministry {
  slug: MinistrySlug;
  name: string;
  tagline: string;
  schedule: string;
  location: string;
  leader: string;
  description: string;
  image: string;
  accent: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
}

export interface VisitPlan {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceTime: '9:00 AM EAT' | '11:30 AM EAT';
  partySize: number;
  kidsCheckIn: boolean;
  visitDate: string;
  questions?: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  type: 'General Inquiry' | 'Prayer Request' | 'Pastoral Care' | 'Join a Ministry';
  fullName: string;
  email: string;
  phone?: string;
  message: string;
  confidential?: boolean;
  createdAt: string;
}

export interface GivingDemoRecord {
  id: string;
  method: 'M-Pesa' | 'Bank Transfer' | 'Card / Stripe';
  fund: string;
  frequency: 'One-Time' | 'Monthly';
  currency: 'KES' | 'USD';
  amount: number;
  donorName: string;
  donorEmail: string;
  createdAt: string;
}
