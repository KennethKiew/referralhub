import { supabase } from '../lib/supabase';
import type { Job } from '../types/database';

export interface JobFilters {
    search?: string;
    locations?: string[];
    industries?: string[];
    levels?: string[];
    sponsorshipMin?: number;
    hasReferral?: boolean;
}

// =====================================================
// Get all jobs with optional filters
// =====================================================
export async function getJobs(filters?: JobFilters): Promise<Job[]> {
    let query = supabase
        .from('jobs')
        .select('*')
        .eq('is_active', true)
        .order('posted_at', { ascending: false });

    if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,company.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    if (filters?.locations && filters.locations.length > 0) {
        query = query.in('location', filters.locations);
    }

    if (filters?.industries && filters.industries.length > 0) {
        query = query.in('industry', filters.industries);
    }

    if (filters?.levels && filters.levels.length > 0) {
        query = query.in('level', filters.levels);
    }

    if (filters?.sponsorshipMin !== undefined) {
        query = query.gte('sponsorship_likelihood', filters.sponsorshipMin);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching jobs:', error);
        return [];
    }

    return data || [];
}

// =====================================================
// Get single job by ID
// =====================================================
export async function getJobById(id: string): Promise<Job | null> {
    const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching job:', error);
        return null;
    }

    return data;
}

// =====================================================
// Search jobs with full-text search
// =====================================================
export async function searchJobs(
    query: string,
    filters?: Omit<JobFilters, 'search'>
): Promise<Job[]> {
    return getJobs({ ...filters, search: query });
}

// =====================================================
// Get recommended jobs for a candidate
// Based on their profile preferences
// =====================================================
export async function getRecommendedJobs(
    desiredRoles: string[],
    preferredLocations: string[],
    industries: string[],
    limit: number = 10
): Promise<Job[]> {
    // First try to match by industry and location
    const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('is_active', true)
        .order('sponsorship_likelihood', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('Error fetching recommended jobs:', error);
        return [];
    }

    // Score and sort jobs based on preference matching
    const scoredJobs = (data || []).map(job => {
        let score = 0;

        // Check if job title matches desired roles
        if (desiredRoles.some(role =>
            job.title.toLowerCase().includes(role.toLowerCase())
        )) {
            score += 30;
        }

        // Check location match
        if (preferredLocations.some(loc =>
            job.location.toLowerCase().includes(loc.toLowerCase())
        )) {
            score += 25;
        }

        // Check industry match
        if (job.industry && industries.some(ind =>
            job.industry!.toLowerCase().includes(ind.toLowerCase())
        )) {
            score += 20;
        }

        // Add sponsorship likelihood as part of score
        score += job.sponsorship_likelihood * 0.25;

        return { ...job, fitScore: Math.min(Math.round(score + 50), 100) };
    });

    // Sort by score descending
    return scoredJobs.sort((a, b) => b.fitScore - a.fitScore);
}

// =====================================================
// Get jobs that a referee can refer for
// Based on their eligible roles and company
// =====================================================
export async function getJobsForReferee(
    company: string,
    eligibleRoles: string[]
): Promise<Job[]> {
    const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('is_active', true)
        .ilike('company', `%${company}%`)
        .order('posted_at', { ascending: false });

    if (error) {
        console.error('Error fetching referee jobs:', error);
        return [];
    }

    return data || [];
}
