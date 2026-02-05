import { supabase } from '../lib/supabase';
import type { Profile, CandidateProfile, RefereeProfile } from '../types/database';

// =====================================================
// Profile Service
// =====================================================

export async function getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

    if (error) {
        console.error('Error fetching profile:', error);
        return null;
    }
    return data;
}

export async function updateProfile(
    userId: string,
    data: Partial<Profile>
): Promise<{ success: boolean; error: Error | null }> {
    const { error } = await supabase
        .from('profiles')
        .update(data)
        .eq('id', userId);

    return {
        success: !error,
        error: error ? new Error(error.message) : null
    };
}

// =====================================================
// Candidate Profile Service
// =====================================================

export async function getCandidateProfile(userId: string): Promise<CandidateProfile | null> {
    const { data, error } = await supabase
        .from('candidate_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Error fetching candidate profile:', error);
    }
    return data;
}

export async function createCandidateProfile(
    userId: string,
    data: {
        cv_url?: string;
        linkedin_url?: string;
        desired_roles?: string[];
        preferred_locations?: string[];
        industries?: string[];
        visa_status?: string;
    }
): Promise<{ success: boolean; error: Error | null }> {
    const { error } = await supabase
        .from('candidate_profiles')
        .insert({
            user_id: userId,
            ...data
        });

    return {
        success: !error,
        error: error ? new Error(error.message) : null
    };
}

export async function updateCandidateProfile(
    userId: string,
    data: Partial<CandidateProfile>
): Promise<{ success: boolean; error: Error | null }> {
    // First check if profile exists
    const existing = await getCandidateProfile(userId);

    if (existing) {
        const { error } = await supabase
            .from('candidate_profiles')
            .update(data)
            .eq('user_id', userId);

        return {
            success: !error,
            error: error ? new Error(error.message) : null
        };
    } else {
        // Create new profile
        return createCandidateProfile(userId, data);
    }
}

// =====================================================
// Referee Profile Service
// =====================================================

export async function getRefereeProfile(userId: string): Promise<RefereeProfile | null> {
    const { data, error } = await supabase
        .from('referee_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

    if (error && error.code !== 'PGRST116') {
        console.error('Error fetching referee profile:', error);
    }
    return data;
}

export async function createRefereeProfile(
    userId: string,
    data: {
        company: string;
        employment_proof_url?: string;
        eligible_roles?: string[];
        locations?: string[];
        referral_fee?: string;
    }
): Promise<{ success: boolean; error: Error | null }> {
    const { error } = await supabase
        .from('referee_profiles')
        .insert({
            user_id: userId,
            ...data
        });

    return {
        success: !error,
        error: error ? new Error(error.message) : null
    };
}

export async function updateRefereeProfile(
    userId: string,
    data: Partial<RefereeProfile>
): Promise<{ success: boolean; error: Error | null }> {
    // First check if profile exists
    const existing = await getRefereeProfile(userId);

    if (existing) {
        const { error } = await supabase
            .from('referee_profiles')
            .update(data)
            .eq('user_id', userId);

        return {
            success: !error,
            error: error ? new Error(error.message) : null
        };
    } else {
        // Create new profile
        return createRefereeProfile(userId, data as { company: string });
    }
}

// =====================================================
// File Upload Service
// =====================================================

export async function uploadFile(
    bucket: 'cvs' | 'employment-proofs' | 'avatars',
    userId: string,
    file: File
): Promise<{ url: string | null; error: Error | null }> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file);

    if (uploadError) {
        return { url: null, error: new Error(uploadError.message) };
    }

    const { data } = supabase.storage
        .from(bucket)
        .getPublicUrl(fileName);

    return { url: data.publicUrl, error: null };
}
