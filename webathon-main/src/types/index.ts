export type EventCategory = 'all' | 'hackathon' | 'ctf' | 'esports' | 'workshop' | 'treasure-hunt';

export interface FestEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'all'>;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  date: string;
  time: string;
  venue: string;
  teamSize: string;
  eligibility: string;
  fee: string;
  prizePool: string;
  prizeBreakdown?: { place: string; amount: string }[];
  rules: string[];
  timeline: { time: string; activity: string }[];
  image: string;
  featured?: boolean;
}

export interface Speaker {
  id: string;
  name: string;
  designation: string;
  organization: string;
  shortBio: string;
  fullBio: string;
  sessionTopic: string;
  sessionTime: string;
  sessionVenue: string;
  image: string;
  linkedin?: string;
  twitter?: string;
}

export interface ScheduleItem {
  id: string;
  day: 'day1' | 'day2';
  time: string;
  title: string;
  venue: string;
  category: 'tech' | 'design' | 'esports' | 'workshop';
  eventId?: string;
  speaker?: string;
  description: string;
  highlight?: boolean;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'title' | 'gold' | 'community';
  logoText: string;
  tagline: string;
  website: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  year: string;
  category: string;
  image: string;
  caption: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'registration' | 'events' | 'venue';
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  year: string;
  selectedEventId: string;
  teamName?: string;
  teamMembers?: string[];
  agreeTerms: boolean;
}

export interface GeneratedTicket {
  ticketId: string;
  fullName: string;
  email: string;
  college: string;
  eventName: string;
  teamName?: string;
  qrData: string;
  issueDate: string;
  status: 'VERIFIED' | 'VIP' | 'ATTENDEE';
}
