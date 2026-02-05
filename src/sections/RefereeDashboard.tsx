import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  Users, 
  BarChart3, 
  CreditCard, 
  Bell,
  LogOut,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle,
  User,
  ChevronRight,
  TrendingUp,
  Star
} from 'lucide-react';
import type { Screen } from '../App';
import type { Notification } from '../types';

interface RefereeDashboardProps {
  onNavigate: (screen: Screen) => void;
  onSwitchRole?: () => void;
  onUpgrade: () => void;
  onNotification: (type: Notification['type'], message: string) => void;
}

export function RefereeDashboard({ 
  onNavigate, 
  onSwitchRole, 
  onUpgrade,
  onNotification 
}: RefereeDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);

  const stats = [
    { 
      label: 'Pending Referrals', 
      value: '5', 
      change: '3 new today',
      icon: Clock,
      color: '#F59E0B'
    },
    { 
      label: 'Successful Referrals', 
      value: '12', 
      change: '+2 this month',
      icon: CheckCircle,
      color: '#10B981'
    },
    { 
      label: 'Fees Earned', 
      value: '$2,400', 
      change: 'Lifetime earnings',
      icon: DollarSign,
      color: '#3F6EE6'
    },
  ];

  const referralRequests = [
    {
      id: '1',
      candidateInitials: 'AJ',
      role: 'Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      status: 'pending',
      requestedAt: '2 hours ago',
      matchScore: 92,
    },
    {
      id: '2',
      candidateInitials: 'MG',
      role: 'Product Manager',
      company: 'Google',
      location: 'Remote',
      status: 'pending',
      requestedAt: '5 hours ago',
      matchScore: 88,
    },
    {
      id: '3',
      candidateInitials: 'DK',
      role: 'UX Designer',
      company: 'Google',
      location: 'New York, NY',
      status: 'pending',
      requestedAt: '1 day ago',
      matchScore: 85,
    },
  ];

  const eligibleJobs = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'Mountain View, CA',
      referrals: 3,
    },
    {
      id: '2',
      title: 'Staff Product Manager',
      department: 'Product',
      location: 'Remote',
      referrals: 1,
    },
    {
      id: '3',
      title: 'Senior UX Designer',
      department: 'Design',
      location: 'New York, NY',
      referrals: 0,
    },
  ];

  const notifications = [
    { id: '1', message: 'New referral request received!', time: '5 min ago', unread: true },
    { id: '2', message: 'Your referral was hired! Fee earned: $200', time: '2 hours ago', unread: true },
    { id: '3', message: 'Candidate accepted your referral', time: '1 day ago', unread: false },
  ];

  const handleAcceptRequest = (_requestId: string) => {
    onNotification('success', 'Referral request accepted!');
  };

  const handleDeclineRequest = (_requestId: string) => {
    onNotification('info', 'Referral request declined');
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
              { id: 'jobs', label: 'Jobs to Refer', icon: Briefcase },
              { id: 'referrals', label: 'Referrals', icon: Users },
              { id: 'insights', label: 'Insights', icon: TrendingUp },
              { id: 'subscription', label: 'Subscription', icon: CreditCard },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'jobs') onNavigate('referee-job-list');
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
              <User className="w-5 h-5" />
              <span className="font-medium">Switch to Candidate</span>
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
              <h1 className="text-2xl font-bold text-[#2B2B2B]">Referee Dashboard</h1>
              <p className="text-[#666666]">Manage your referrals and help candidates succeed.</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#34D399] rounded-full flex items-center justify-center text-white font-medium">
                  JD
                </div>
                <div className="hidden md:block">
                  <p className="font-medium text-[#2B2B2B]">John Doe</p>
                  <p className="text-xs text-[#666666]">Verified Referee</p>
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
            {/* Referral Requests */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[#2B2B2B]">Incoming Referral Requests</h2>
                <Button
                  variant="outline"
                  className="text-[#3F6EE6] border-[#3F6EE6]"
                >
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {referralRequests.map((request) => (
                  <div
                    key={request.id}
                    className="bg-white rounded-xl p-6 border border-[#E6E6E6]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-full flex items-center justify-center text-white font-bold">
                          {request.candidateInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 bg-[#F59E0B]/10 text-[#F59E0B] text-xs rounded-full">
                              Anonymous
                            </span>
                            <span className="text-sm text-[#999999]">{request.requestedAt}</span>
                          </div>
                          <h3 className="font-semibold text-[#2B2B2B]">{request.role}</h3>
                          <p className="text-[#666666]">{request.company}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-[#999999]">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {request.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-4 h-4" />
                              Match: {request.matchScore}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDeclineRequest(request.id)}
                          className="px-4 py-2 border border-[#E6E6E6] text-[#666666] rounded-lg hover:bg-[#F8F8F8] transition-colors"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() => handleAcceptRequest(request.id)}
                          className="px-4 py-2 bg-[#3F6EE6] text-white rounded-lg hover:bg-[#3F6EE6]/90 transition-colors"
                        >
                          Accept
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Eligible Jobs */}
              <div className="bg-white rounded-xl p-6 border border-[#E6E6E6]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-[#2B2B2B]">Jobs You Can Refer</h2>
                  <Button
                    onClick={() => onNavigate('referee-job-list')}
                    variant="ghost"
                    className="text-[#3F6EE6] text-sm"
                  >
                    View All
                  </Button>
                </div>
                <div className="space-y-4">
                  {eligibleJobs.map((job) => (
                    <div key={job.id} className="p-4 bg-[#F8F8F8] rounded-lg">
                      <h3 className="font-medium text-[#2B2B2B]">{job.title}</h3>
                      <p className="text-sm text-[#666666]">{job.department} • {job.location}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-[#999999]">{job.referrals} active referrals</span>
                        <button className="text-[#3F6EE6] text-sm font-medium">Refer</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-xl p-6 text-white">
                <h2 className="text-lg font-semibold mb-4">Your Impact</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">People Helped</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Hire Rate</span>
                    <span className="font-semibold">68%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Avg. Response Time</span>
                    <span className="font-semibold">4 hours</span>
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
