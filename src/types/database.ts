// Database types generated from Supabase schema

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    name: string;
                    email: string;
                    role: 'candidate' | 'referee' | 'both';
                    tier: 'free' | 'premium' | 'pro';
                    avatar_url: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    name: string;
                    email: string;
                    role: 'candidate' | 'referee' | 'both';
                    tier?: 'free' | 'premium' | 'pro';
                    avatar_url?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    email?: string;
                    role?: 'candidate' | 'referee' | 'both';
                    tier?: 'free' | 'premium' | 'pro';
                    avatar_url?: string | null;
                    updated_at?: string;
                };
            };
            candidate_profiles: {
                Row: {
                    id: string;
                    user_id: string;
                    cv_url: string | null;
                    linkedin_url: string | null;
                    desired_roles: string[];
                    preferred_locations: string[];
                    industries: string[];
                    visa_status: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    cv_url?: string | null;
                    linkedin_url?: string | null;
                    desired_roles?: string[];
                    preferred_locations?: string[];
                    industries?: string[];
                    visa_status?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    cv_url?: string | null;
                    linkedin_url?: string | null;
                    desired_roles?: string[];
                    preferred_locations?: string[];
                    industries?: string[];
                    visa_status?: string | null;
                    updated_at?: string;
                };
            };
            referee_profiles: {
                Row: {
                    id: string;
                    user_id: string;
                    company: string;
                    employment_proof_url: string | null;
                    is_verified: boolean;
                    eligible_roles: string[];
                    locations: string[];
                    referral_fee: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    company: string;
                    employment_proof_url?: string | null;
                    is_verified?: boolean;
                    eligible_roles?: string[];
                    locations?: string[];
                    referral_fee?: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    company?: string;
                    employment_proof_url?: string | null;
                    is_verified?: boolean;
                    eligible_roles?: string[];
                    locations?: string[];
                    referral_fee?: string;
                    updated_at?: string;
                };
            };
            jobs: {
                Row: {
                    id: string;
                    title: string;
                    company: string;
                    location: string;
                    salary: string | null;
                    job_type: string;
                    level: string | null;
                    industry: string | null;
                    description: string | null;
                    requirements: string[];
                    sponsorship_likelihood: number;
                    logo: string | null;
                    is_active: boolean;
                    posted_at: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    title: string;
                    company: string;
                    location: string;
                    salary?: string | null;
                    job_type?: string;
                    level?: string | null;
                    industry?: string | null;
                    description?: string | null;
                    requirements?: string[];
                    sponsorship_likelihood?: number;
                    logo?: string | null;
                    is_active?: boolean;
                    posted_at?: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    title?: string;
                    company?: string;
                    location?: string;
                    salary?: string | null;
                    job_type?: string;
                    level?: string | null;
                    industry?: string | null;
                    description?: string | null;
                    requirements?: string[];
                    sponsorship_likelihood?: number;
                    logo?: string | null;
                    is_active?: boolean;
                    updated_at?: string;
                };
            };
            referral_requests: {
                Row: {
                    id: string;
                    candidate_id: string;
                    referee_id: string;
                    job_id: string | null;
                    status: 'pending' | 'accepted' | 'declined' | 'expired';
                    is_anonymous: boolean;
                    match_score: number;
                    message: string | null;
                    requested_at: string;
                    responded_at: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    candidate_id: string;
                    referee_id: string;
                    job_id?: string | null;
                    status?: 'pending' | 'accepted' | 'declined' | 'expired';
                    is_anonymous?: boolean;
                    match_score?: number;
                    message?: string | null;
                    requested_at?: string;
                    responded_at?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    status?: 'pending' | 'accepted' | 'declined' | 'expired';
                    is_anonymous?: boolean;
                    match_score?: number;
                    message?: string | null;
                    responded_at?: string | null;
                    updated_at?: string;
                };
            };
            subscriptions: {
                Row: {
                    id: string;
                    user_id: string;
                    tier: 'free' | 'premium' | 'pro';
                    billing_cycle: 'monthly' | 'yearly';
                    starts_at: string;
                    expires_at: string | null;
                    is_active: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    tier?: 'free' | 'premium' | 'pro';
                    billing_cycle?: 'monthly' | 'yearly';
                    starts_at?: string;
                    expires_at?: string | null;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    tier?: 'free' | 'premium' | 'pro';
                    billing_cycle?: 'monthly' | 'yearly';
                    starts_at?: string;
                    expires_at?: string | null;
                    is_active?: boolean;
                    updated_at?: string;
                };
            };
            notifications: {
                Row: {
                    id: string;
                    user_id: string;
                    type: 'success' | 'error' | 'warning' | 'info';
                    message: string;
                    is_read: boolean;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    type: 'success' | 'error' | 'warning' | 'info';
                    message: string;
                    is_read?: boolean;
                    created_at?: string;
                };
                Update: {
                    is_read?: boolean;
                };
            };
        };
    };
}

// Convenience types
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type CandidateProfile = Database['public']['Tables']['candidate_profiles']['Row'];
export type RefereeProfile = Database['public']['Tables']['referee_profiles']['Row'];
export type Job = Database['public']['Tables']['jobs']['Row'];
export type ReferralRequest = Database['public']['Tables']['referral_requests']['Row'];
export type Subscription = Database['public']['Tables']['subscriptions']['Row'];
export type DbNotification = Database['public']['Tables']['notifications']['Row'];
