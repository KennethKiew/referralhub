import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Briefcase, 
  ArrowLeft, 
  Search, 
  MapPin,
  DollarSign,
  Star,
  CheckCircle,
  SlidersHorizontal,
  Lock,
  Play
} from 'lucide-react';
import type { Notification } from '../types';

interface JobSearchProps {
  onBack: () => void;
  onUpgrade: () => void;
  onNotification: (type: Notification['type'], message: string) => void;
}

export function JobSearch({ onBack, onUpgrade, onNotification }: JobSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const filters = {
    locations: ['San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX', 'Remote'],
    sponsorshipLikelihood: ['High (80%+)', 'Medium (50-79%)', 'Low (<50%)'],
    referralAvailability: ['Has Referral', 'No Referral'],
    seniority: ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'],
    industries: ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting'],
  };

  const jobs = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      salary: '$150k - $200k',
      type: 'Full-time',
      level: 'Senior Level',
      industry: 'Technology',
      sponsorshipLikelihood: 85,
      fitScore: 92,
      hasReferral: true,
      description: 'We are looking for a Senior Software Engineer to join our team and help build scalable systems that serve billions of users.',
      requirements: [
        '5+ years of software engineering experience',
        'Strong proficiency in Python, Java, or C++',
        'Experience with distributed systems',
        'BS/MS in Computer Science or equivalent',
      ],
      logo: 'G',
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'Meta',
      location: 'Menlo Park, CA',
      salary: '$140k - $180k',
      type: 'Full-time',
      level: 'Senior Level',
      industry: 'Technology',
      sponsorshipLikelihood: 72,
      fitScore: 88,
      hasReferral: true,
      description: 'Lead product development for our core platform features, working closely with engineering, design, and business teams.',
      requirements: [
        '4+ years of product management experience',
        'Strong analytical and communication skills',
        'Experience with A/B testing and data analysis',
        'MBA or equivalent experience preferred',
      ],
      logo: 'M',
    },
    {
      id: '3',
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      salary: '$160k - $220k',
      type: 'Full-time',
      level: 'Senior Level',
      industry: 'Technology',
      sponsorshipLikelihood: 65,
      fitScore: 85,
      hasReferral: false,
      description: 'Join our data science team to build models that personalize content recommendations for millions of users.',
      requirements: [
        '3+ years of data science experience',
        'Strong programming skills in Python and SQL',
        'Experience with machine learning frameworks',
        'MS/PhD in Statistics, CS, or related field',
      ],
      logo: 'N',
    },
    {
      id: '4',
      title: 'UX Designer',
      company: 'Apple',
      location: 'Cupertino, CA',
      salary: '$130k - $170k',
      type: 'Full-time',
      level: 'Mid Level',
      industry: 'Technology',
      sponsorshipLikelihood: 78,
      fitScore: 82,
      hasReferral: true,
      description: 'Design intuitive and beautiful user experiences for our flagship products.',
      requirements: [
        '3+ years of UX design experience',
        'Proficiency in Figma, Sketch, or Adobe XD',
        'Strong portfolio demonstrating user-centered design',
        'Experience with design systems',
      ],
      logo: 'A',
    },
    {
      id: '5',
      title: 'Machine Learning Engineer',
      company: 'OpenAI',
      location: 'San Francisco, CA',
      salary: '$200k - $300k',
      type: 'Full-time',
      level: 'Senior Level',
      industry: 'Technology',
      sponsorshipLikelihood: 90,
      fitScore: 95,
      hasReferral: false,
      description: 'Work on cutting-edge AI systems and help shape the future of artificial intelligence.',
      requirements: [
        '5+ years of ML engineering experience',
        'Deep expertise in deep learning frameworks',
        'Published research in top-tier venues',
        'PhD in ML, CS, or related field preferred',
      ],
      logo: 'O',
    },
  ];

  const selectedJobData = jobs.find(j => j.id === selectedJob);

  const handleRequestReferral = (_jobId: string) => {
    onNotification('success', 'Referral request sent!');
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-[#E6E6E6] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[#666666] hover:text-[#2B2B2B] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Dashboard</span>
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#3F6EE6] rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#2B2B2B]">ReferralHub</span>
          </div>
          
          <div className="w-32" />
        </div>
      </header>

      {/* Search Bar */}
      <div className="bg-white border-b border-[#E6E6E6] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999999]" />
              <Input
                placeholder="Search jobs, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
              />
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className={`h-12 px-6 ${showFilters ? 'border-[#3F6EE6] text-[#3F6EE6]' : ''}`}
            >
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              Filters
            </Button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 p-6 bg-[#F8F8F8] rounded-xl">
              <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                <div>
                  <h4 className="font-medium text-[#2B2B2B] mb-3">Location</h4>
                  <div className="space-y-2">
                    {filters.locations.map((location) => (
                      <label key={location} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-[#E6E6E6] text-[#3F6EE6] focus:ring-[#3F6EE6]" />
                        <span className="text-sm text-[#666666]">{location}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-[#2B2B2B] mb-3">Sponsorship</h4>
                  <div className="space-y-2">
                    {filters.sponsorshipLikelihood.map((level) => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-[#E6E6E6] text-[#3F6EE6] focus:ring-[#3F6EE6]" />
                        <span className="text-sm text-[#666666]">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-[#2B2B2B] mb-3">Referral</h4>
                  <div className="space-y-2">
                    {filters.referralAvailability.map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-[#E6E6E6] text-[#3F6EE6] focus:ring-[#3F6EE6]" />
                        <span className="text-sm text-[#666666]">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-[#2B2B2B] mb-3">Seniority</h4>
                  <div className="space-y-2">
                    {filters.seniority.map((level) => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-[#E6E6E6] text-[#3F6EE6] focus:ring-[#3F6EE6]" />
                        <span className="text-sm text-[#666666]">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-[#2B2B2B] mb-3">Industry</h4>
                  <div className="space-y-2">
                    {filters.industries.map((industry) => (
                      <label key={industry} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-[#E6E6E6] text-[#3F6EE6] focus:ring-[#3F6EE6]" />
                        <span className="text-sm text-[#666666]">{industry}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Job List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#2B2B2B]">
                  {jobs.length} jobs found
                </h2>
                <select className="px-4 py-2 border border-[#E6E6E6] rounded-lg text-sm text-[#666666] bg-white">
                  <option>Most Relevant</option>
                  <option>Newest First</option>
                  <option>Highest Salary</option>
                  <option>Best Match</option>
                </select>
              </div>

              {jobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job.id)}
                  className={`bg-white rounded-xl p-6 border cursor-pointer transition-all ${
                    selectedJob === job.id
                      ? 'border-[#3F6EE6] shadow-lg'
                      : 'border-[#E6E6E6] hover:border-[#3F6EE6]/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                        {job.logo}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#2B2B2B]">{job.title}</h3>
                        <p className="text-[#666666]">{job.company}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-[#999999]">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {job.salary}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      {job.hasReferral && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#10B981]/10 text-[#10B981] rounded-full text-sm mb-2">
                          <CheckCircle className="w-4 h-4" />
                          Referral
                        </span>
                      )}
                      <div className="flex items-center gap-4 mt-2">
                        <div className="text-right">
                          <p className="text-sm text-[#666666]">Match</p>
                          <p className="text-lg font-semibold text-[#3F6EE6]">{job.fitScore}%</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-[#666666]">Visa</p>
                          <p className="text-lg font-semibold text-[#10B981]">{job.sponsorshipLikelihood}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Job Details */}
            <div className="lg:sticky lg:top-8 h-fit">
              {selectedJobData ? (
                <div className="bg-white rounded-xl border border-[#E6E6E6] overflow-hidden">
                  <div className="p-6 border-b border-[#E6E6E6]">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                          {selectedJobData.logo}
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold text-[#2B2B2B]">{selectedJobData.title}</h2>
                          <p className="text-[#666666]">{selectedJobData.company}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-[#999999]">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {selectedJobData.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {selectedJobData.salary}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-4">
                      <div className="flex-1 p-3 bg-[#F8F8F8] rounded-lg text-center">
                        <p className="text-sm text-[#666666]">Match Score</p>
                        <p className="text-xl font-semibold text-[#3F6EE6]">{selectedJobData.fitScore}%</p>
                      </div>
                      <div className="flex-1 p-3 bg-[#F8F8F8] rounded-lg text-center">
                        <p className="text-sm text-[#666666]">Sponsorship</p>
                        <p className="text-xl font-semibold text-[#10B981]">{selectedJobData.sponsorshipLikelihood}%</p>
                      </div>
                      <div className="flex-1 p-3 bg-[#F8F8F8] rounded-lg text-center">
                        <p className="text-sm text-[#666666]">Referral</p>
                        <p className="text-xl font-semibold text-[#F59E0B]">
                          {selectedJobData.hasReferral ? 'Yes' : 'No'}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        onClick={() => handleRequestReferral(selectedJobData.id)}
                        className="flex-1 btn-primary"
                      >
                        {selectedJobData.hasReferral ? 'Request Referral' : 'Apply Directly'}
                      </Button>
                      <Button variant="outline" className="px-4">
                        <Star className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    <div>
                      <h3 className="font-semibold text-[#2B2B2B] mb-2">Description</h3>
                      <p className="text-[#666666]">{selectedJobData.description}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#2B2B2B] mb-2">Requirements</h3>
                      <ul className="space-y-2">
                        {selectedJobData.requirements.map((req, index) => (
                          <li key={index} className="flex items-start gap-2 text-[#666666]">
                            <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Locked Insights */}
                    <div className="relative p-4 bg-[#F8F8F8] rounded-xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />
                      
                      <h3 className="font-semibold text-[#2B2B2B] mb-3 flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Premium Insights
                      </h3>
                      
                      <div className="space-y-3 opacity-50">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#666666]">Competition Level</span>
                          <span className="text-sm font-medium">High (127 applicants)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#666666]">Avg. Response Time</span>
                          <span className="text-sm font-medium">5-7 days</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#666666]">Hiring Timeline</span>
                          <span className="text-sm font-medium">3-4 weeks</span>
                        </div>
                      </div>

                      <div className="relative z-20 mt-4 text-center">
                        <div className="flex gap-2">
                          <Button
                            onClick={onUpgrade}
                            variant="outline"
                            className="flex-1 text-[#3F6EE6] border-[#3F6EE6]"
                          >
                            <Play className="w-4 h-4 mr-1" />
                            Watch Ad
                          </Button>
                          <Button
                            onClick={onUpgrade}
                            className="flex-1 btn-primary"
                          >
                            <Star className="w-4 h-4 mr-1" />
                            Upgrade
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-[#E6E6E6] p-12 text-center">
                  <div className="w-16 h-16 bg-[#F8F8F8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-[#999999]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#2B2B2B] mb-2">Select a Job</h3>
                  <p className="text-[#666666]">Click on a job to view details and apply</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
