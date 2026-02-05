import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  X, 
  Check, 
  Star,
  Zap,
  Crown,
  Play
} from 'lucide-react';
import type { SubscriptionTier } from '../types';

interface SubscriptionModalProps {
  onClose: () => void;
  onSelectTier: (tier: SubscriptionTier) => void;
}

export function SubscriptionModal({ onClose, onSelectTier }: SubscriptionModalProps) {
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const tiers = [
    {
      id: 'free' as SubscriptionTier,
      name: 'Free',
      price: 0,
      description: 'Get started with basic features',
      icon: Star,
      color: '#666666',
      features: [
        '1 referral request per week',
        'Basic job search',
        'Limited company insights',
        'Ads enabled',
        'Email support',
      ],
      notIncluded: [
        'Advanced analytics',
        'Priority referral matching',
        'Unlimited referrals',
        'Ad-free experience',
      ],
    },
    {
      id: 'premium' as SubscriptionTier,
      name: 'Premium',
      price: billingCycle === 'monthly' ? 35 : 29,
      description: 'Most popular for job seekers',
      icon: Zap,
      color: '#3F6EE6',
      featured: true,
      features: [
        '5 referral requests per week',
        'Advanced job search filters',
        'Full company insights',
        'Ad-free experience',
        'Priority support',
        'Sponsorship likelihood scores',
        'Resume optimization tips',
      ],
      notIncluded: [
        'Unlimited referrals',
        'Dedicated account manager',
      ],
    },
    {
      id: 'pro' as SubscriptionTier,
      name: 'Pro',
      price: billingCycle === 'monthly' ? 69 : 59,
      description: 'For serious job seekers',
      icon: Crown,
      color: '#F59E0B',
      features: [
        'Unlimited referral requests',
        'AI-powered job matching',
        'Advanced analytics dashboard',
        'Ad-free experience',
        'Priority support',
        'Sponsorship likelihood scores',
        'Resume optimization tips',
        'Interview preparation guides',
        'Salary negotiation tips',
        'Dedicated account manager',
      ],
      notIncluded: [],
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#E6E6E6] p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#2B2B2B]">Choose Your Plan</h2>
            <p className="text-[#666666]">Unlock premium features to accelerate your job search</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F8F8F8] rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-[#666666]" />
          </button>
        </div>

        <div className="p-6">
          {/* Billing Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-4 p-1 bg-[#F8F8F8] rounded-lg">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-[#2B2B2B] shadow-sm'
                    : 'text-[#666666]'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-[#2B2B2B] shadow-sm'
                    : 'text-[#666666]'
                }`}
              >
                Yearly
                <span className="px-2 py-0.5 bg-[#10B981]/10 text-[#10B981] text-xs rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Watch Ad Option */}
          <div className="mb-8 p-4 bg-[#F8F8F8] rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3F6EE6]/10 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-[#3F6EE6]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2B2B2B]">Watch an Ad</h3>
                <p className="text-sm text-[#666666]">Unlock premium insights for 24 hours</p>
              </div>
            </div>
            <Button
              onClick={() => onSelectTier('free')}
              variant="outline"
              className="text-[#3F6EE6] border-[#3F6EE6]"
            >
              Watch Ad
            </Button>
          </div>

          {/* Tier Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier) => {
              const Icon = tier.icon;
              const isSelected = selectedTier === tier.id;
              
              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`relative rounded-2xl border-2 p-6 cursor-pointer transition-all ${
                    tier.featured
                      ? 'border-[#3F6EE6] bg-[#3F6EE6]/5'
                      : isSelected
                      ? 'border-[#3F6EE6]'
                      : 'border-[#E6E6E6] hover:border-[#3F6EE6]/50'
                  }`}
                >
                  {/* Featured Badge */}
                  {tier.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1 bg-[#3F6EE6] text-white text-sm font-medium rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-[#3F6EE6] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}

                  {/* Icon & Name */}
                  <div className="mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${tier.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: tier.color }} />
                    </div>
                    <h3 className="text-xl font-semibold text-[#2B2B2B]">{tier.name}</h3>
                    <p className="text-sm text-[#666666]">{tier.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-[#2B2B2B]">${tier.price}</span>
                      {tier.price > 0 && (
                        <span className="text-[#666666]">/month</span>
                      )}
                    </div>
                    {tier.price > 0 && billingCycle === 'yearly' && (
                      <p className="text-sm text-[#10B981]">Billed annually</p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-[#666666]">{feature}</span>
                      </li>
                    ))}
                    {tier.notIncluded.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 opacity-50">
                        <X className="w-5 h-5 text-[#999999] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-[#999999]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    onClick={() => onSelectTier(tier.id)}
                    className={`w-full ${
                      tier.featured || isSelected
                        ? 'btn-primary'
                        : 'bg-[#F8F8F8] text-[#2B2B2B] hover:bg-[#E6E6E6]'
                    }`}
                  >
                    {tier.id === 'free' ? 'Continue Free' : 'Get Started'}
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-[#666666]">
              All plans include a 14-day money-back guarantee. No questions asked.
            </p>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <a href="#" className="text-[#3F6EE6] hover:underline">Terms of Service</a>
              <a href="#" className="text-[#3F6EE6] hover:underline">Privacy Policy</a>
              <a href="#" className="text-[#3F6EE6] hover:underline">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
