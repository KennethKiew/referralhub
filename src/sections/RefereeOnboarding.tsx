import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Briefcase,
  ArrowLeft,
  ArrowRight,
  Building2,
  MapPin,
  DollarSign,
  CheckCircle,
  X,
  Upload,
  BadgeCheck
} from 'lucide-react';

interface RefereeOnboardingProps {
  onComplete: () => void;
  onBack: () => void;
}

export function RefereeOnboarding({ onComplete, onBack }: RefereeOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  // Form state
  const [company, setCompany] = useState('');
  const [employmentProof, setEmploymentProof] = useState<File | null>(null);
  const [eligibleRoles, setEligibleRoles] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [referralFee, setReferralFee] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [locationInput, setLocationInput] = useState('');

  const totalSteps = 3;

  const feeOptions = [
    { value: 'none', label: 'No Fee - I want to help' },
    { value: '50', label: '$50 per successful referral' },
    { value: '100', label: '$100 per successful referral' },
    { value: '200', label: '$200 per successful referral' },
    { value: '500', label: '$500 per successful referral' },
    { value: 'custom', label: 'Custom amount' },
  ];

  const popularRoles = ['Software Engineer', 'Product Manager', 'Data Scientist', 'UX Designer', 'Marketing Manager', 'Sales Representative'];
  const popularLocations = ['San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX', 'Remote', 'London, UK'];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEmploymentProof(file);
    }
  };

  const addTag = (type: 'role' | 'location', value: string) => {
    if (!value.trim()) return;

    if (type === 'role') {
      if (!eligibleRoles.includes(value)) {
        setEligibleRoles([...eligibleRoles, value]);
      }
      setRoleInput('');
    } else if (type === 'location') {
      if (!locations.includes(value)) {
        setLocations([...locations, value]);
      }
      setLocationInput('');
    }
  };

  const removeTag = (type: 'role' | 'location', value: string) => {
    if (type === 'role') {
      setEligibleRoles(eligibleRoles.filter(r => r !== value));
    } else if (type === 'location') {
      setLocations(locations.filter(l => l !== value));
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
        setIsAnimating(false);
      }, 300);
    } else {
      onBack();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return company && employmentProof;
      case 2:
        return eligibleRoles.length > 0 && locations.length > 0;
      case 3:
        return referralFee;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-[#E6E6E6] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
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
            <span className="text-sm text-[#666666]">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-[#666666]">
              {currentStep === 1 && 'Employment Verification'}
              {currentStep === 2 && 'Referral Preferences'}
              {currentStep === 3 && 'Referral Fee Setup'}
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(currentStep / totalSteps) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className={`w-full max-w-2xl transition-all duration-300 ${isAnimating ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'}`}>

          {/* Step 1: Employment Verification */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3">
                  Verify Your Employment
                </h1>
                <p className="text-[#666666]">
                  Help us verify that you're a current employee
                </p>
              </div>

              <div className="space-y-6">
                {/* Company Name */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <Building2 className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Current Company</Label>
                  </div>
                  <Input
                    placeholder="Enter your company name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="h-12 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
                  />
                </div>

                {/* Employment Proof */}
                <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-[#E6E6E6] hover:border-[#3F6EE6] transition-colors">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[#3F6EE6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BadgeCheck className="w-8 h-8 text-[#3F6EE6]" />
                    </div>
                    <h3 className="font-semibold text-[#2B2B2B] mb-2">Upload Employment Proof</h3>
                    <p className="text-sm text-[#666666] mb-4">
                      Pay stub, offer letter, or employee ID (we'll keep this private)
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="employment-proof"
                    />
                    <label
                      htmlFor="employment-proof"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8F8F8] rounded-lg text-[#2B2B2B] font-medium cursor-pointer hover:bg-[#E6E6E6] transition-colors"
                    >
                      <Upload className="w-5 h-5" />
                      {employmentProof ? employmentProof.name : 'Choose File'}
                    </label>
                  </div>
                </div>

                {/* Info Box */}
                <div className="bg-[#3F6EE6]/5 rounded-xl p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#3F6EE6] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#666666]">
                    Your employment information is securely stored and only used for verification purposes.
                    It will not be shared with candidates.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Referral Preferences */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3">
                  Referral Preferences
                </h1>
                <p className="text-[#666666]">
                  Tell us which roles you can refer for
                </p>
              </div>

              <div className="space-y-6">
                {/* Eligible Roles */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Roles You Can Refer For</Label>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {eligibleRoles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#3F6EE6]/10 text-[#3F6EE6] rounded-full text-sm"
                      >
                        {role}
                        <button
                          onClick={() => removeTag('role', role)}
                          className="hover:text-[#EF4444]"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a role (e.g., Software Engineer)"
                      value={roleInput}
                      onChange={(e) => setRoleInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag('role', roleInput)}
                      className="flex-1 h-11 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
                    />
                    <Button
                      onClick={() => addTag('role', roleInput)}
                      variant="outline"
                      className="h-11 px-4"
                    >
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {popularRoles.map((role) => (
                      <button
                        key={role}
                        onClick={() => addTag('role', role)}
                        className="px-3 py-1 bg-[#F8F8F8] text-[#666666] rounded-full text-sm hover:bg-[#E6E6E6] transition-colors"
                      >
                        + {role}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Locations */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Office Locations</Label>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {locations.map((location) => (
                      <span
                        key={location}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#10B981]/10 text-[#10B981] rounded-full text-sm"
                      >
                        {location}
                        <button
                          onClick={() => removeTag('location', location)}
                          className="hover:text-[#EF4444]"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a location (e.g., San Francisco, CA)"
                      value={locationInput}
                      onChange={(e) => setLocationInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag('location', locationInput)}
                      className="flex-1 h-11 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
                    />
                    <Button
                      onClick={() => addTag('location', locationInput)}
                      variant="outline"
                      className="h-11 px-4"
                    >
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {popularLocations.map((location) => (
                      <button
                        key={location}
                        onClick={() => addTag('location', location)}
                        className="px-3 py-1 bg-[#F8F8F8] text-[#666666] rounded-full text-sm hover:bg-[#E6E6E6] transition-colors"
                      >
                        + {location}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Referral Fee */}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3">
                  Referral Fee Setup
                </h1>
                <p className="text-[#666666]">
                  Choose your referral fee structure (optional)
                </p>
              </div>

              <div className="space-y-6">
                {/* Fee Options */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <DollarSign className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Referral Fee</Label>
                  </div>
                  <div className="space-y-3">
                    {feeOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setReferralFee(option.value)}
                        className={`w-full p-4 rounded-xl border text-left transition-all ${referralFee === option.value
                            ? 'border-[#3F6EE6] bg-[#3F6EE6]/5'
                            : 'border-[#E6E6E6] hover:border-[#3F6EE6]/50'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${referralFee === option.value ? 'border-[#3F6EE6]' : 'border-[#E6E6E6]'
                            }`}>
                            {referralFee === option.value && (
                              <div className="w-2.5 h-2.5 bg-[#3F6EE6] rounded-full" />
                            )}
                          </div>
                          <span className={`${referralFee === option.value ? 'text-[#3F6EE6] font-medium' : 'text-[#666666]'
                            }`}>
                            {option.label}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Fee Input */}
                {referralFee === 'custom' && (
                  <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                    <Label className="text-[#2B2B2B] font-semibold mb-3 block">Custom Amount</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999999]" />
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        className="pl-10 h-12 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
                      />
                    </div>
                  </div>
                )}

                {/* Info Box */}
                <div className="bg-[#10B981]/5 rounded-xl p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#666666]">
                    <p className="font-medium text-[#2B2B2B] mb-1">How it works:</p>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Candidates pay the fee only after successful hire</li>
                      <li>We handle all payments securely</li>
                      <li>You can change this anytime in settings</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              onClick={handleBack}
              variant="outline"
              className="btn-secondary px-8"
            >
              {currentStep === 1 ? 'Back to Role Selection' : 'Previous'}
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`btn-primary px-8 ${!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {currentStep === totalSteps ? (
                <>
                  Complete
                  <CheckCircle className="w-5 h-5 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
