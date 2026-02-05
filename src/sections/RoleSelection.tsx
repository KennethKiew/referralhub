import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  ArrowLeft, 
  User,
  Users,
  UserCog,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import type { UserRole } from '../App';

interface RoleSelectionProps {
  onSelectRole: (role: UserRole) => void;
  onBack: () => void;
}

export function RoleSelection({ onSelectRole, onBack }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const roles = [
    {
      id: 'candidate' as UserRole,
      title: 'International Job Seeker',
      subtitle: 'Candidate',
      description: 'Looking for job opportunities with visa sponsorship and referrals',
      icon: User,
      benefits: [
        'Browse jobs with sponsorship likelihood',
        'Connect with verified employee referees',
        'Get insights on visa feasibility',
        'Track your application progress',
      ],
      color: '#3F6EE6',
    },
    {
      id: 'referee' as UserRole,
      title: 'Referee / Employee',
      subtitle: 'Referrer',
      description: 'Help others get hired and earn referral bonuses',
      icon: Users,
      benefits: [
        'Refer qualified candidates to your company',
        'Earn referral bonuses when they get hired',
        'Build your professional network',
        'Help others achieve their career goals',
      ],
      color: '#10B981',
    },
    {
      id: 'both' as UserRole,
      title: 'Both',
      subtitle: 'Dual Role',
      description: 'Job seeker who can also refer others to their company',
      icon: UserCog,
      benefits: [
        'All candidate benefits',
        'All referee benefits',
        'Switch between dashboards',
        'Maximize your opportunities',
      ],
      color: '#F59E0B',
    },
  ];

  const handleContinue = () => {
    if (selectedRole) {
      setIsAnimating(true);
      setTimeout(() => {
        onSelectRole(selectedRole);
      }, 300);
    }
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
            <span className="font-medium">Back</span>
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#3F6EE6] rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#2B2B2B]">ReferralHub</span>
          </div>
          
          <div className="w-20" />
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#666666]">Step 2 of 3</span>
            <span className="text-sm text-[#666666]">Role Selection</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '66%' }} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className={`w-full max-w-5xl transition-all duration-300 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          {/* Welcome Text */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#2B2B2B] mb-3">
              Choose Your Role
            </h1>
            <p className="text-lg text-[#666666] max-w-xl mx-auto">
              Select how you want to use ReferralHub. You can always change this later in your settings.
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`relative text-left bg-white rounded-2xl p-6 border-2 transition-all duration-300 ${
                    isSelected 
                      ? 'border-[#3F6EE6] shadow-lg scale-[1.02]' 
                      : 'border-[#E6E6E6] hover:border-[#3F6EE6]/50 hover:shadow-md'
                  }`}
                >
                  {/* Selected Badge */}
                  {isSelected && (
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#3F6EE6] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  )}

                  {/* Icon */}
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300"
                    style={{ 
                      backgroundColor: `${role.color}15`,
                      transform: isSelected ? 'scale(1.1)' : 'scale(1)'
                    }}
                  >
                    <Icon 
                      className="w-7 h-7" 
                      style={{ color: role.color }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-[#2B2B2B] mb-1">
                    {role.title}
                  </h3>
                  <span 
                    className="inline-block text-xs font-medium px-2 py-1 rounded-full mb-3"
                    style={{ 
                      backgroundColor: `${role.color}15`,
                      color: role.color 
                    }}
                  >
                    {role.subtitle}
                  </span>
                  <p className="text-[#666666] text-sm mb-4">
                    {role.description}
                  </p>

                  {/* Benefits */}
                  <ul className="space-y-2">
                    {role.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle 
                          className="w-4 h-4 mt-0.5 flex-shrink-0" 
                          style={{ color: role.color }}
                        />
                        <span className="text-sm text-[#666666]">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Continue Button */}
          <div className="flex justify-center">
            <Button
              onClick={handleContinue}
              disabled={!selectedRole}
              className={`btn-primary text-lg px-12 py-4 transition-all duration-300 ${
                selectedRole ? 'opacity-100' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Help Text */}
          <p className="text-center text-sm text-[#999999] mt-6">
            Not sure? You can select "Both" and explore both experiences.
          </p>
        </div>
      </main>
    </div>
  );
}
