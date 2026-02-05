import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  ArrowLeft, 
  MapPin,
  CheckCircle,
  Search,
  Filter,
  Clock
} from 'lucide-react';
import type { Notification } from '../types';

interface RefereeJobListProps {
  onBack: () => void;
  onNotification: (type: Notification['type'], message: string) => void;
}

export function RefereeJobList({ onBack, onNotification }: RefereeJobListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const jobs = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Google',
      department: 'Engineering',
      location: 'Mountain View, CA',
      type: 'Full-time',
      referrals: 3,
      pendingRequests: 2,
      description: 'We are looking for experienced software engineers to join our core infrastructure team.',
      requirements: [
        '5+ years of software engineering experience',
        'Strong proficiency in Python, Java, or C++',
        'Experience with distributed systems',
      ],
      logo: 'G',
    },
    {
      id: '2',
      title: 'Staff Product Manager',
      company: 'Google',
      department: 'Product',
      location: 'Remote',
      type: 'Full-time',
      referrals: 1,
      pendingRequests: 0,
      description: 'Lead product strategy for our cloud platform offerings.',
      requirements: [
        '7+ years of product management experience',
        'Strong analytical and communication skills',
        'Experience with enterprise SaaS products',
      ],
      logo: 'G',
    },
    {
      id: '3',
      title: 'Senior UX Designer',
      company: 'Google',
      department: 'Design',
      location: 'New York, NY',
      type: 'Full-time',
      referrals: 0,
      pendingRequests: 1,
      description: 'Design intuitive experiences for our consumer products.',
      requirements: [
        '5+ years of UX design experience',
        'Proficiency in Figma and design systems',
        'Strong portfolio demonstrating impact',
      ],
      logo: 'G',
    },
    {
      id: '4',
      title: 'Data Scientist',
      company: 'Google',
      department: 'Data Science',
      location: 'Seattle, WA',
      type: 'Full-time',
      referrals: 2,
      pendingRequests: 3,
      description: 'Build models to improve search quality and user experience.',
      requirements: [
        'MS/PhD in Statistics, CS, or related field',
        'Strong programming skills in Python and SQL',
        'Experience with ML frameworks',
      ],
      logo: 'G',
    },
    {
      id: '5',
      title: 'Engineering Manager',
      company: 'Google',
      department: 'Engineering',
      location: 'Austin, TX',
      type: 'Full-time',
      referrals: 1,
      pendingRequests: 0,
      description: 'Lead a team of engineers building next-generation products.',
      requirements: [
        '5+ years of engineering management experience',
        'Strong technical background',
        'Experience scaling teams',
      ],
      logo: 'G',
    },
  ];

  const candidateRequests = [
    {
      id: '1',
      initials: 'AJ',
      role: 'Software Engineer',
      matchScore: 92,
      requestedAt: '2 hours ago',
    },
    {
      id: '2',
      initials: 'MG',
      role: 'Software Engineer',
      matchScore: 88,
      requestedAt: '5 hours ago',
    },
  ];

  const selectedJobData = jobs.find(j => j.id === selectedJob);

  const handleAcceptRequest = (_requestId: string) => {
    onNotification('success', 'Referral request accepted!');
  };

  const handleDeclineRequest = (_requestId: string) => {
    onNotification('info', 'Referral request declined');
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
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 h-12 border border-[#E6E6E6] rounded-lg focus:border-[#3F6EE6] focus:ring-1 focus:ring-[#3F6EE6] outline-none"
              />
            </div>
            <Button variant="outline" className="h-12 px-6">
              <Filter className="w-5 h-5 mr-2" />
              Filter
            </Button>
          </div>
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
                  Jobs You Can Refer For
                </h2>
                <span className="text-sm text-[#666666]">{jobs.length} positions</span>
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
                        <p className="text-[#666666]">{job.department}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-[#999999]">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {job.type}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-[#3F6EE6]/10 text-[#3F6EE6] rounded-full text-sm">
                          {job.referrals} referrals
                        </span>
                      </div>
                      {job.pendingRequests > 0 && (
                        <span className="px-2 py-1 bg-[#F59E0B]/10 text-[#F59E0B] rounded-full text-sm">
                          {job.pendingRequests} pending
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Job Details & Requests */}
            <div className="lg:sticky lg:top-8 h-fit space-y-6">
              {selectedJobData ? (
                <>
                  {/* Job Details */}
                  <div className="bg-white rounded-xl border border-[#E6E6E6] overflow-hidden">
                    <div className="p-6 border-b border-[#E6E6E6]">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                          {selectedJobData.logo}
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold text-[#2B2B2B]">{selectedJobData.title}</h2>
                          <p className="text-[#666666]">{selectedJobData.department}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-[#999999]">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {selectedJobData.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" />
                              {selectedJobData.type}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 mb-4">
                        <div className="flex-1 p-3 bg-[#F8F8F8] rounded-lg text-center">
                          <p className="text-sm text-[#666666]">Total Referrals</p>
                          <p className="text-xl font-semibold text-[#3F6EE6]">{selectedJobData.referrals}</p>
                        </div>
                        <div className="flex-1 p-3 bg-[#F8F8F8] rounded-lg text-center">
                          <p className="text-sm text-[#666666]">Pending</p>
                          <p className="text-xl font-semibold text-[#F59E0B]">{selectedJobData.pendingRequests}</p>
                        </div>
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
                    </div>
                  </div>

                  {/* Pending Requests */}
                  {selectedJobData.pendingRequests > 0 && (
                    <div className="bg-white rounded-xl border border-[#E6E6E6] p-6">
                      <h3 className="font-semibold text-[#2B2B2B] mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#F59E0B]" />
                        Pending Requests ({selectedJobData.pendingRequests})
                      </h3>
                      
                      <div className="space-y-4">
                        {candidateRequests.map((request) => (
                          <div key={request.id} className="flex items-center justify-between p-4 bg-[#F8F8F8] rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-full flex items-center justify-center text-white text-sm font-medium">
                                {request.initials}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 bg-[#F59E0B]/10 text-[#F59E0B] text-xs rounded-full">
                                    Anonymous
                                  </span>
                                  <span className="text-xs text-[#999999]">{request.requestedAt}</span>
                                </div>
                                <p className="text-sm text-[#666666]">Match Score: {request.matchScore}%</p>
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleDeclineRequest(request.id)}
                                className="px-3 py-1.5 border border-[#E6E6E6] text-[#666666] rounded-lg text-sm hover:bg-white transition-colors"
                              >
                                Decline
                              </button>
                              <button
                                onClick={() => handleAcceptRequest(request.id)}
                                className="px-3 py-1.5 bg-[#3F6EE6] text-white rounded-lg text-sm hover:bg-[#3F6EE6]/90 transition-colors"
                              >
                                Accept
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-white rounded-xl border border-[#E6E6E6] p-12 text-center">
                  <div className="w-16 h-16 bg-[#F8F8F8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-[#999999]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#2B2B2B] mb-2">Select a Job</h3>
                  <p className="text-[#666666]">Click on a job to view details and manage requests</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
