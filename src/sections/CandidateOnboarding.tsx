import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Briefcase,
  ArrowLeft,
  ArrowRight,
  Upload,
  Linkedin,
  FileText,
  MapPin,
  Building2,
  Globe,
  CheckCircle,
  X
} from 'lucide-react';

interface CandidateOnboardingProps {
  onComplete: () => void;
  onBack: () => void;
}

export function CandidateOnboarding({ onComplete, onBack }: CandidateOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  // Form state
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [desiredRoles, setDesiredRoles] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);
  const [visaStatus, setVisaStatus] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [industryInput, setIndustryInput] = useState('');

  const totalSteps = 3;

  const visaOptions = [
    { value: 'uscitizen', label: 'US Citizen' },
    { value: 'greencard', label: 'Green Card Holder' },
    { value: 'h1b', label: 'H-1B Visa' },
    { value: 'opt', label: 'OPT / STEM OPT' },
    { value: 'l1', label: 'L-1 Visa' },
    { value: 'tn', label: 'TN Visa' },
    { value: 'other', label: 'Other Visa Type' },
    { value: 'need sponsorship', label: 'Need Sponsorship' },
  ];

  const popularRoles = ['Software Engineer', 'Product Manager', 'Data Scientist', 'UX Designer', 'Marketing Manager'];
  const popularLocations = ['San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX', 'Remote'];
  const popularIndustries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting'];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFile(file);
    }
  };

  const addTag = (type: 'role' | 'location' | 'industry', value: string) => {
    if (!value.trim()) return;

    if (type === 'role') {
      if (!desiredRoles.includes(value)) {
        setDesiredRoles([...desiredRoles, value]);
      }
      setRoleInput('');
    } else if (type === 'location') {
      if (!locations.includes(value)) {
        setLocations([...locations, value]);
      }
      setLocationInput('');
    } else if (type === 'industry') {
      if (!industries.includes(value)) {
        setIndustries([...industries, value]);
      }
      setIndustryInput('');
    }
  };

  const removeTag = (type: 'role' | 'location' | 'industry', value: string) => {
    if (type === 'role') {
      setDesiredRoles(desiredRoles.filter(r => r !== value));
    } else if (type === 'location') {
      setLocations(locations.filter(l => l !== value));
    } else if (type === 'industry') {
      setIndustries(industries.filter(i => i !== value));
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
        return cvFile || linkedinUrl;
      case 2:
        return desiredRoles.length > 0 && locations.length > 0;
      case 3:
        return industries.length > 0 && visaStatus;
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
              {currentStep === 1 && 'Profile Setup'}
              {currentStep === 2 && 'Job Preferences'}
              {currentStep === 3 && 'Additional Info'}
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

          {/* Step 1: Profile Setup */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3">
                  Set Up Your Profile
                </h1>
                <p className="text-[#666666]">
                  Upload your CV or connect your LinkedIn profile
                </p>
              </div>

              <div className="space-y-6">
                {/* CV Upload */}
                <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-[#E6E6E6] hover:border-[#3F6EE6] transition-colors">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[#3F6EE6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-8 h-8 text-[#3F6EE6]" />
                    </div>
                    <h3 className="font-semibold text-[#2B2B2B] mb-2">Upload Your CV</h3>
                    <p className="text-sm text-[#666666] mb-4">PDF, DOC, or DOCX up to 5MB</p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="cv-upload"
                    />
                    <label
                      htmlFor="cv-upload"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8F8F8] rounded-lg text-[#2B2B2B] font-medium cursor-pointer hover:bg-[#E6E6E6] transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      {cvFile ? cvFile.name : 'Choose File'}
                    </label>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#E6E6E6]" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-[#F8F8F8] text-[#999999]">Or</span>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#0077B5]/10 rounded-lg flex items-center justify-center">
                      <Linkedin className="w-5 h-5 text-[#0077B5]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2B2B2B]">LinkedIn Profile</h3>
                      <p className="text-sm text-[#666666]">Paste your LinkedIn URL</p>
                    </div>
                  </div>
                  <Input
                    type="url"
                    placeholder="https://linkedin.com/in/yourprofile"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    className="h-12 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Job Preferences */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3">
                  Job Preferences
                </h1>
                <p className="text-[#666666]">
                  Tell us what you're looking for
                </p>
              </div>

              <div className="space-y-6">
                {/* Desired Roles */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Desired Roles</Label>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {desiredRoles.map((role) => (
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
                    <Label className="text-[#2B2B2B] font-semibold">Preferred Locations</Label>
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

          {/* Step 3: Additional Info */}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3">
                  Additional Information
                </h1>
                <p className="text-[#666666]">
                  Help us find the best opportunities for you
                </p>
              </div>

              <div className="space-y-6">
                {/* Industries */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <Building2 className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Industries</Label>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {industries.map((industry) => (
                      <span
                        key={industry}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#F59E0B]/10 text-[#F59E0B] rounded-full text-sm"
                      >
                        {industry}
                        <button
                          onClick={() => removeTag('industry', industry)}
                          className="hover:text-[#EF4444]"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add an industry (e.g., Technology)"
                      value={industryInput}
                      onChange={(e) => setIndustryInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag('industry', industryInput)}
                      className="flex-1 h-11 border-[#E6E6E6] focus:border-[#3F6EE6] focus:ring-[#3F6EE6]"
                    />
                    <Button
                      onClick={() => addTag('industry', industryInput)}
                      variant="outline"
                      className="h-11 px-4"
                    >
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {popularIndustries.map((industry) => (
                      <button
                        key={industry}
                        onClick={() => addTag('industry', industry)}
                        className="px-3 py-1 bg-[#F8F8F8] text-[#666666] rounded-full text-sm hover:bg-[#E6E6E6] transition-colors"
                      >
                        + {industry}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visa Status */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E6E6]">
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-5 h-5 text-[#3F6EE6]" />
                    <Label className="text-[#2B2B2B] font-semibold">Visa Status</Label>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {visaOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setVisaStatus(option.value)}
                        className={`p-3 rounded-xl border text-left transition-all ${visaStatus === option.value
                            ? 'border-[#3F6EE6] bg-[#3F6EE6]/5'
                            : 'border-[#E6E6E6] hover:border-[#3F6EE6]/50'
                          }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${visaStatus === option.value ? 'border-[#3F6EE6]' : 'border-[#E6E6E6]'
                            }`}>
                            {visaStatus === option.value && (
                              <div className="w-2 h-2 bg-[#3F6EE6] rounded-full" />
                            )}
                          </div>
                          <span className={`text-sm ${visaStatus === option.value ? 'text-[#3F6EE6] font-medium' : 'text-[#666666]'
                            }`}>
                            {option.label}
                          </span>
                        </div>
                      </button>
                    ))}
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
