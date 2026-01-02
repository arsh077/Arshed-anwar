
export enum UserRole {
  CLIENT = 'CLIENT',
  LAWYER = 'LAWYER',
  ADMIN = 'ADMIN',
  PARTNER = 'PARTNER'
}

export enum LegalDomain {
  FAMILY = 'Family Law',
  TENANCY = 'Tenancy & Rent',
  EMPLOYMENT = 'Employment',
  CONSUMER = 'Consumer Disputes',
  CRIMINAL = 'Basic Criminal Guidance'
}

export interface TriageResponse {
  domain: LegalDomain;
  urgency: 'Low' | 'Medium' | 'High';
  summary: string;
  recommendedActions: string[];
  followUpQuestions: string[];
}

export interface Session {
  id: string;
  clientId: string;
  lawyerId?: string;
  domain: LegalDomain;
  status: 'pending' | 'active' | 'completed';
  startTime: string;
  endTime?: string;
  summary?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  verified?: boolean;
}
