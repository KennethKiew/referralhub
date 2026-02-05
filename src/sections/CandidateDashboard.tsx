import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  Search,
  Building2,
  Users, 
  BarChart3, 
  CreditCard, 
  Bell,
  LogOut,
  MapPin,
  DollarSign,
  TrendingUp,
  Lock,
  Play,
  Star,
  CheckCircle,
  ChevronRight
} from 'lucide-react';
import type { Screen } from '../App';
import type { Notification } from '../types';

interface CandidateDashboardProps {
  onNavigate: (screen: Screen) => void;
  onSwitchRole?: () => void;
  onUpgrade: () => void;
  onNotification: (type: Notification['type'], message: string) => void;
}

export function CandidateDashboard({ 
  onNavigate, 
  onSwitchRole, 
  onUpgrade,
  onNotification 
}: CandidateDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);

  const stats = [
    { 
      label: 'Applications Submitted', 
      value: '12', 
      change: '+3 this week',
      icon: Briefcase,
      color: '#3F6EE6'
    },
    { 
      label: 'Interviews Received', 
      value: '4', 
      change: '+2 this week',
      icon: Users,
      color: '#10B981'
    },
    { 
      label: 'Sponsorship Likelihood', 
      value: '78%', 
      change: 'Based on your profile',
      icon: TrendingUp,
      color: '#F59E0B'
    },
  ];

  const jobs = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      salary: '$150k - $200k',
      type: 'Full-time',
      sponsorshipLikelihood: 85,
      fitScore: 92,
      hasReferral: true,
      logo: 'G',
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'Meta',
      location: 'Menlo Park, CA',
      salary: '$140k - $180k',
      type: 'Full-time',
      sponsorshipLikelihood: 72,
      fitScore: 88,
      hasReferral: true,
      logo: 'M',
    },
    {
      id: '3',
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      salary: '$160k - $220k',
      type: 'Full-time',
      sponsorshipLikelihood: 65,
      fitScore: 85,
      hasReferral: false,
      logo: 'N',
    },
  ];

  const referrals = [
    {
      id: '1',
      name: 'Sarah Chen',
      company: 'Google',
      role: 'Senior Engineer',
      initials: 'SC',
      available: true,
    },
    {
      id: '2',
      name: 'Michael Park',
      company: 'Meta',
      role: 'Engineering Manager',
      initials: 'MP',
      available: true,
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      company: 'Netflix',
      role: 'Staff Engineer',
      initials: 'ER',
      available: false,
    },
  ];

  const notifications = [
    { id: '1', message: 'Your referral request was accepted!', time: '2 min ago', unread: true },
    { id: '2', message: 'New job match: Software Engineer at Apple', time: '1 hour ago', unread: true },
    { id: '3', message: 'Interview scheduled for tomorrow', time: '3 hours ago', unread: false },
  ];

  const handleRequestReferral = (_referralId: string) => {
    onNotification('success', 'Referral request sent successfully!');
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#E6E6E6] fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-[#3F6EE6] rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#2B2B2B]">ReferralHub</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'jobs', label: 'Jobs', icon: Search },
              { id: 'companies', label: 'Companies', icon: Building2 },
              { id: 'referrals', label: 'Referrals', icon: Users },
              { id: 'insights', label: 'Insights', icon: TrendingUp },
              { id: 'subscription', label: 'Subscription', icon: CreditCard },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'jobs') onNavigate('job-search');
                  if (item.id === 'subscription') onUpgrade();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#3F6EE6]/10 text-[#3F6EE6]'
                    : 'text-[#666666] hover:bg-[#F8F8F8]'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#E6E6E6]">
          {onSwitchRole && (
            <button
              onClick={onSwitchRole}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#666666] hover:bg-[#F8F8F8] transition-colors mb-2"
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">Switch to Referee</span>
            </button>
          )}
          <button
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#666666] hover:bg-[#F8F8F8] transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        {/* Header */}
        <header className="bg-white border-b border-[#E6E6E6] px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#2B2B2B]">Candidate Dashboard</h1>
              <p className="text-[#666666]">Welcome back! Here's your job search overview.</p>
            </div>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-[#666666] hover:bg-[#F8F8F8] rounded-lg transition-colors"
                >
                  <Bell className="w-6 h-6" />
                  {notifications.some(n => n.unread) && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full" />
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-[#E6E6E6] z-50">
                    <div className="p-4 border-b border-[#E6E6E6]">
                      <h3 className="font-semibold text-[#2B2B2B]">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-[#E6E6E6] hover:bg-[#F8F8F8] cursor-pointer ${
                            notification.unread ? 'bg-[#3F6EE6]/5' : ''
                          }`}
                        >
                          <p className="text-sm text-[#2B2B2B]">{notification.message}</p>
                          <p className="text-xs text-[#999999] mt-1">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-full flex items-center justify-center text-white font-medium">
                  JD
                </div>
                <div className="hidden md:block">
                  <p className="font-medium text-[#2B2B2B]">John Doe</p>
                  <p className="text-xs text-[#666666]">Free Plan</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="kpi-card">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                    <span className="text-xs text-[#10B981] font-medium">{stat.change}</span>
                  </div>
                  <p className="text-3xl font-bold text-[#2B2B2B] mb-1">{stat.value}</p>
                  <p className="text-sm text-[#666666]">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Job Listings */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[#2B2B2B]">Recommended Jobs</h2>
                <Button
                  onClick={() => onNavigate('job-search')}
                  variant="outline"
                  className="text-[#3F6EE6] border-[#3F6EE6]"
                >
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-xl p-6 border border-[#E6E6E6] hover:border-[#3F6EE6]/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                          {job.logo}
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#2B2B2B] group-hover:text-[#3F6EE6] transition-colors">
                            {job.title}
                          </h3>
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
                            Referral Available
                          </span>
                        )}
                        <div className="flex items-center gap-4 mt-2">
                          <div className="text-right">
                            <p className="text-sm text-[#666666]">Match Score</p>
                            <p className="text-lg font-semibold text-[#3F6EE6]">{job.fitScore}%</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-[#666666]">Sponsorship</p>
                            <p className="text-lg font-semibold text-[#10B981]">{job.sponsorshipLikelihood}%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Available Referrers */}
              <div className="bg-white rounded-xl p-6 border border-[#E6E6E6]">
                <h2 className="text-lg font-semibold text-[#2B2B2B] mb-4">Verified Referrers</h2>
                <div className="space-y-4">
                  {referrals.map((referral) => (
                    <div key={referral.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {referral.initials}
                        </div>
                        <div>
                          <p className="font-medium text-[#2B2B2B]">{referral.name}</p>
                          <p className="text-xs text-[#666666]">{referral.company} • {referral.role}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRequestReferral(referral.id)}
                        disabled={!referral.available}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          referral.available
                            ? 'bg-[#3F6EE6] text-white hover:bg-[#3F6EE6]/90'
                            : 'bg-[#E6E6E6] text-[#999999] cursor-not-allowed'
                        }`}
                      >
                        {referral.available ? 'Request' : 'Busy'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Locked Insights Panel */}
              <div className="bg-white rounded-xl p-6 border border-[#E6E6E6] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent z-10" />
                
                <h2 className="text-lg font-semibold text-[#2B2B2B] mb-4">Premium Insights</h2>
                
                <div className="space-y-4 opacity-50">
                  <div className="p-4 bg-[#F8F8F8] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#666666]">Your Market Value</span>
                      <Lock className="w-4 h-4 text-[#999999]" />
                    </div>
                    <p className="text-2xl font-bold text-[#2B2B2B]">$145k - $185k</p>
                  </div>
                  
                  <div className="p-4 bg-[#F8F8F8] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#666666]">Competition Level</span>
                      <Lock className="w-4 h-4 text-[#999999]" />
                    </div>
                    <p className="text-lg font-medium text-[#2B2B2B]">Medium (42 applicants)</p>
                  </div>
                  
                  <div className="p-4 bg-[#F8F8F8] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#666666]">Hiring Timeline</span>
                      <Lock className="w-4 h-4 text-[#999999]" />
                    </div>
                    <p className="text-lg font-medium text-[#2B2B2B]">2-3 weeks average</p>
                  </div>
                </div>

                <div className="relative z-20 mt-4 text-center">
                  <p className="text-sm text-[#666666] mb-3">Unlock advanced insights</p>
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
        </div>
      </main>
    </div>
  );
}
