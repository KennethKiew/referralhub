-- =====================================================
-- ReferralHub Database Schema for Supabase
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. Profiles Table (linked to auth.users)
-- =====================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('candidate', 'referee', 'both')),
  tier TEXT NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'premium', 'pro')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 2. Candidate Profiles Table
-- =====================================================
CREATE TABLE IF NOT EXISTS candidate_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cv_url TEXT,
  linkedin_url TEXT,
  desired_roles TEXT[] DEFAULT '{}',
  preferred_locations TEXT[] DEFAULT '{}',
  industries TEXT[] DEFAULT '{}',
  visa_status TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- =====================================================
-- 3. Referee Profiles Table
-- =====================================================
CREATE TABLE IF NOT EXISTS referee_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  company TEXT NOT NULL,
  employment_proof_url TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  eligible_roles TEXT[] DEFAULT '{}',
  locations TEXT[] DEFAULT '{}',
  referral_fee TEXT DEFAULT 'none',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- =====================================================
-- 4. Jobs Table
-- =====================================================
CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  salary TEXT,
  job_type TEXT DEFAULT 'Full-time',
  level TEXT,
  industry TEXT,
  description TEXT,
  requirements TEXT[] DEFAULT '{}',
  sponsorship_likelihood INTEGER DEFAULT 0 CHECK (sponsorship_likelihood >= 0 AND sponsorship_likelihood <= 100),
  logo TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  posted_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 5. Referral Requests Table
-- =====================================================
CREATE TABLE IF NOT EXISTS referral_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidate_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  referee_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'expired')),
  is_anonymous BOOLEAN DEFAULT TRUE,
  match_score INTEGER DEFAULT 0,
  message TEXT,
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  responded_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 6. Subscriptions Table
-- =====================================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  tier TEXT NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'premium', 'pro')),
  billing_cycle TEXT DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly')),
  starts_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- =====================================================
-- 7. Notifications Table
-- =====================================================
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('success', 'error', 'warning', 'info')),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- Row Level Security (RLS) Policies
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidate_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE referee_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE referral_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read/update their own profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Candidate Profiles: Users can manage their own
CREATE POLICY "Users can view own candidate profile" ON candidate_profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own candidate profile" ON candidate_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own candidate profile" ON candidate_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Referee Profiles: Users can manage their own, others can view verified referees
CREATE POLICY "Users can view own referee profile" ON referee_profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view verified referees" ON referee_profiles
  FOR SELECT USING (is_verified = TRUE);

CREATE POLICY "Users can update own referee profile" ON referee_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own referee profile" ON referee_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Jobs: Public read access
CREATE POLICY "Anyone can view active jobs" ON jobs
  FOR SELECT USING (is_active = TRUE);

-- Referral Requests: Involved parties can view
CREATE POLICY "Candidates can view own requests" ON referral_requests
  FOR SELECT USING (auth.uid() = candidate_id);

CREATE POLICY "Referees can view requests to them" ON referral_requests
  FOR SELECT USING (auth.uid() = referee_id);

CREATE POLICY "Candidates can create requests" ON referral_requests
  FOR INSERT WITH CHECK (auth.uid() = candidate_id);

CREATE POLICY "Referees can update requests to them" ON referral_requests
  FOR UPDATE USING (auth.uid() = referee_id);

-- Subscriptions: Users can manage their own
CREATE POLICY "Users can view own subscription" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own subscription" ON subscriptions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own subscription" ON subscriptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Notifications: Users can view/manage their own
CREATE POLICY "Users can view own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "System can insert notifications" ON notifications
  FOR INSERT WITH CHECK (TRUE);

-- =====================================================
-- Triggers for updated_at
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_candidate_profiles_updated_at BEFORE UPDATE ON candidate_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_referee_profiles_updated_at BEFORE UPDATE ON referee_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_referral_requests_updated_at BEFORE UPDATE ON referral_requests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Function to create profile on signup
-- =====================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    NEW.email,
    'candidate'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile on auth.users insert
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- Sample Jobs Data (Optional)
-- =====================================================
INSERT INTO jobs (title, company, location, salary, job_type, level, industry, description, requirements, sponsorship_likelihood, logo)
VALUES 
  ('Senior Software Engineer', 'Google', 'Mountain View, CA', '$150k - $200k', 'Full-time', 'Senior Level', 'Technology', 
   'We are looking for a Senior Software Engineer to join our team and help build scalable systems that serve billions of users.',
   ARRAY['5+ years of software engineering experience', 'Strong proficiency in Python, Java, or C++', 'Experience with distributed systems', 'BS/MS in Computer Science or equivalent'],
   85, 'G'),
  ('Product Manager', 'Meta', 'Menlo Park, CA', '$140k - $180k', 'Full-time', 'Senior Level', 'Technology',
   'Lead product development for our core platform features, working closely with engineering, design, and business teams.',
   ARRAY['4+ years of product management experience', 'Strong analytical and communication skills', 'Experience with A/B testing and data analysis', 'MBA or equivalent experience preferred'],
   72, 'M'),
  ('Data Scientist', 'Netflix', 'Los Gatos, CA', '$160k - $220k', 'Full-time', 'Senior Level', 'Technology',
   'Join our data science team to build models that personalize content recommendations for millions of users.',
   ARRAY['3+ years of data science experience', 'Strong programming skills in Python and SQL', 'Experience with machine learning frameworks', 'MS/PhD in Statistics, CS, or related field'],
   65, 'N'),
  ('UX Designer', 'Apple', 'Cupertino, CA', '$130k - $170k', 'Full-time', 'Mid Level', 'Technology',
   'Design intuitive and beautiful user experiences for our flagship products.',
   ARRAY['3+ years of UX design experience', 'Proficiency in Figma, Sketch, or Adobe XD', 'Strong portfolio demonstrating user-centered design', 'Experience with design systems'],
   78, 'A'),
  ('Machine Learning Engineer', 'OpenAI', 'San Francisco, CA', '$200k - $300k', 'Full-time', 'Senior Level', 'Technology',
   'Work on cutting-edge AI systems and help shape the future of artificial intelligence.',
   ARRAY['5+ years of ML engineering experience', 'Deep expertise in deep learning frameworks', 'Published research in top-tier venues', 'PhD in ML, CS, or related field preferred'],
   90, 'O');
