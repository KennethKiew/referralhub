export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: Date;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  sponsorshipLikelihood: number;
  fitScore: number;
  hasReferral: boolean;
  description: string;
  requirements: string[];
  postedAt: string;
}

export interface ReferralRequest {
  id: string;
  candidateName: string;
  candidateInitials: string;
  role: string;
  company: string;
  location: string;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  requestedAt: string;
  anonymous: boolean;
}

export interface RefereeStats {
  pendingReferrals: number;
  successfulReferrals: number;
  feesEarned: number;
}

export interface CandidateStats {
  applicationsSubmitted: number;
  interviewsReceived: number;
  sponsorshipLikelihood: number;
}

export type SubscriptionTier = 'free' | 'premium' | 'pro';

export interface UserProfile {
  name: string;
  email: string;
  role: 'candidate' | 'referee' | 'both';
  tier: SubscriptionTier;
  avatar?: string;
}
