export interface Education {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  yearStart: number;
  yearEnd: number | 'Present';
  honors?: string;
  location?: string;
}

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  isCurrent: boolean;
  description: string;
  highlights?: string[];
  technologies?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  badgeIcon?: string;
  verified: boolean;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
  portfolio?: string;
  youtube?: string;
  substack?: string;
  dribbble?: string;
}

export interface TimeSlot {
  id: string;
  date: string; // YYYY-MM-DD
  dayOfWeek: string;
  startTime: string; // e.g. "09:00 AM"
  endTime: string; // e.g. "10:00 AM"
  isBooked: boolean;
  timezone: string;
}

export interface MentorshipOffering {
  id: string;
  title: string;
  durationMinutes: number;
  description: string;
  price: number; // 0 for free/volunteer
  iconName: string;
}

export interface Review {
  id: string;
  candidateName: string;
  candidateRole: string;
  candidateAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  sessionTopic: string;
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  location: string;
  timezone: string;
  category: MentorCategory;
  bio: string;
  aboutStory: string;
  yearsOfExperience: number;
  rating: number;
  reviewCount: number;
  totalMenteesHelped: number;
  hourlyRate: number; // 0 for free
  languages: string[];
  skills: string[];
  targetCandidates: string[]; // references they mentor (e.g. "Junior Eng", "Career Switcher", "Aspiring PM")
  education: Education[];
  experience: WorkExperience[];
  certifications: Certification[];
  socialLinks: SocialLinks;
  offerings: MentorshipOffering[];
  availability: TimeSlot[];
  reviews: Review[];
  featured?: boolean;
  availableThisWeek?: boolean;
}

export type MentorCategory =
  | 'Engineering & Tech'
  | 'Product & Management'
  | 'Data Science & AI'
  | 'Design & UX'
  | 'Leadership & Exec'
  | 'Marketing & Growth'
  | 'Finance & Strategy';

export interface CandidateReference {
  currentRole: string;
  yearsOfExp: string;
  currentCompanyOrSchool: string;
  targetRole: string;
  targetIndustry: MentorCategory | 'All';
  primaryGoal: string; // e.g. "Resume Review", "Mock Interview", "Career Switch Roadmap", "Tech Architecture"
  preferredTiming: 'Morning' | 'Afternoon' | 'Evening' | 'Weekend' | 'Any';
  urgency: 'This Week' | 'Within 2 Weeks' | 'Flexible';
}

export interface Booking {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorTitle: string;
  mentorCompany: string;
  mentorAvatar: string;
  offeringTitle: string;
  durationMinutes: number;
  date: string;
  timeSlot: string;
  timezone: string;
  price: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  candidateName: string;
  candidateEmail: string;
  candidateReferenceRole: string;
  candidateGoals: string;
  candidateQuestions: string;
  candidateResumeUrl?: string;
  meetingLink: string;
  createdAt: string;
  notes?: string;
}
