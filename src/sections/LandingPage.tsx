import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  Users, 
  Search, 
  Handshake, 
  Star,
  ArrowRight,
  CheckCircle,
  Facebook,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react';

interface LandingPageProps {
  onSignUpClick: () => void;
}

export function LandingPage({ onSignUpClick }: LandingPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { value: '10K+', label: 'Jobs Posted' },
    { value: '5K+', label: 'Companies' },
    { value: '98%', label: 'Success Rate' },
    { value: '24/7', label: 'Support' },
  ];

  const steps = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Create Your Profile',
      description: 'Sign up and create your profile in minutes. Upload your resume and set your job preferences.',
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Browse Jobs',
      description: 'Explore thousands of job listings with visa sponsorship and referral opportunities.',
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: 'Get Referred',
      description: 'Connect with verified employees who can refer you to your dream company.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer at Google',
      quote: 'ReferralHub helped me land my dream job in just 3 weeks. The referral system is game-changing!',
      rating: 5,
    },
    {
      name: 'Michael Rodriguez',
      role: 'Product Manager at Meta',
      quote: 'As a referee, I\'ve helped dozens of candidates while earning extra income. Win-win!',
      rating: 5,
    },
    {
      name: 'Emily Watson',
      role: 'Data Scientist at Amazon',
      quote: 'The visa sponsorship insights saved me so much time. Highly recommend for international job seekers!',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'glass-effect shadow-sm py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#3F6EE6] rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-[#2B2B2B]">ReferralHub</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="nav-link">How It Works</a>
              <a href="#testimonials" className="nav-link">Testimonials</a>
              <a href="#stats" className="nav-link">Success Stories</a>
            </div>
            
            <Button 
              onClick={onSignUpClick}
              className="btn-primary"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#3F6EE6] rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#6B8FF7] rounded-full blur-[150px]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 border border-[#E6E6E6]">
                <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
                <span className="text-sm text-[#666666]">Trusted by 10,000+ job seekers</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2B2B2B] leading-tight">
                Get <span className="text-gradient">Referred.</span>
                <br />
                Get <span className="text-gradient">Hired.</span>
              </h1>
              
              <p className="text-lg text-[#666666] max-w-lg">
                Connect with verified employees for referrals to top companies. 
                Fast, transparent, and effective job searching.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={onSignUpClick}
                  className="btn-primary text-lg px-8 py-4"
                >
                  Find Jobs
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  variant="outline"
                  onClick={onSignUpClick}
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Post a Job
                </Button>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-[#666666]">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span>Join 5,000+ happy users</span>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative lg:h-[500px] flex items-center justify-center">
              {/* Decorative Blob */}
              <div className="absolute w-[400px] h-[400px] bg-[#3F6EE6] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] opacity-20 animate-float-slow" />
              
              {/* Main Image Card */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md animate-float perspective-1000">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#F5F5F5] rounded-xl flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-[#3F6EE6]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#2B2B2B]">Software Engineer</h3>
                    <p className="text-sm text-[#666666]">Google • Mountain View, CA</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-[#F8F8F8] rounded-lg">
                    <span className="text-sm text-[#666666]">Sponsorship Likelihood</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-[#E6E6E6] rounded-full overflow-hidden">
                        <div className="w-[85%] h-full bg-gradient-to-r from-[#10B981] to-[#34D399] rounded-full" />
                      </div>
                      <span className="text-sm font-medium text-[#10B981]">85%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-[#F8F8F8] rounded-lg">
                    <span className="text-sm text-[#666666]">Referral Available</span>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#3F6EE6] rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-[#3F6EE6]">Yes</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 pt-4">
                    <div className="flex-1 h-10 bg-[#F5F5F5] rounded-lg flex items-center px-3">
                      <span className="text-sm text-[#999999]">Match Score</span>
                    </div>
                    <div className="w-16 h-10 bg-[#3F6EE6] rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold">92%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[#2B2B2B]">2,500+</p>
                    <p className="text-xs text-[#666666]">Active Referrers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2B2B2B] mb-4">How It Works</h2>
            <p className="text-lg text-[#666666]">Simple steps to your next career move</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="relative bg-[#F8F8F8] rounded-2xl p-8 card-hover group"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#3F6EE6] rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                  {index + 1}
                </div>
                
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-[#3F6EE6] mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                
                <h3 className="text-xl font-semibold text-[#2B2B2B] mb-3">{step.title}</h3>
                <p className="text-[#666666]">{step.description}</p>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#E6E6E6]">
                    <ArrowRight className="w-4 h-4 text-[#E6E6E6] absolute -right-2 -top-2" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Your Dream Job Section */}
      <section className="py-24 bg-[#F8F8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-3xl opacity-10 transform rotate-3" />
                <div className="relative bg-white rounded-3xl shadow-xl p-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-[#F8F8F8] rounded-xl">
                      <div className="w-12 h-12 bg-[#3F6EE6]/10 rounded-lg flex items-center justify-center">
                        <Search className="w-6 h-6 text-[#3F6EE6]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#2B2B2B]">Smart Job Matching</p>
                        <p className="text-sm text-[#666666]">AI-powered recommendations</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-[#F8F8F8] rounded-xl">
                      <div className="w-12 h-12 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-[#10B981]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#2B2B2B]">Verified Referrals</p>
                        <p className="text-sm text-[#666666]">Connect with real employees</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-[#F8F8F8] rounded-xl">
                      <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                        <Star className="w-6 h-6 text-[#F59E0B]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#2B2B2B]">Sponsorship Insights</p>
                        <p className="text-sm text-[#666666]">Know your visa chances</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-4xl font-bold text-[#2B2B2B]">Find Your Dream Job</h2>
              <p className="text-lg text-[#666666]">
                Discover opportunities that match your skills and career goals. Browse through 
                thousands of job listings from top companies.
              </p>
              <p className="text-[#666666]">
                Filter by location, industry, salary, and more to find the perfect match for your career. 
                Our smart matching algorithm shows you jobs with the highest sponsorship likelihood.
              </p>
              <Button 
                onClick={onSignUpClick}
                className="btn-primary"
              >
                Search Jobs
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Post a Job Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-[#2B2B2B]">Post a Job</h2>
              <p className="text-lg text-[#666666]">
                Find the perfect candidate for your open positions.
              </p>
              <p className="text-[#666666]">
                Reach thousands of qualified job seekers. Our platform connects you with talent 
                from around the world, making hiring faster and more efficient.
              </p>
              <ul className="space-y-3">
                {[
                  'Access to pre-screened candidates',
                  'Employee referral program integration',
                  'AI-powered candidate matching',
                  'Detailed analytics and insights',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                    <span className="text-[#666666]">{item}</span>
                  </li>
                ))}
              </ul>
              <Button 
                onClick={onSignUpClick}
                className="btn-primary"
              >
                Post a Job
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#10B981] to-[#34D399] rounded-3xl opacity-10 transform -rotate-3" />
              <div className="relative bg-white rounded-3xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-[#2B2B2B]">Recent Applicants</h3>
                  <span className="text-sm text-[#3F6EE6]">View All</span>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: 'Alex Johnson', role: 'Senior Developer', match: '95%' },
                    { name: 'Maria Garcia', role: 'Product Manager', match: '92%' },
                    { name: 'David Kim', role: 'UX Designer', match: '88%' },
                  ].map((applicant, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-[#F8F8F8] rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-full flex items-center justify-center text-white font-medium">
                        {applicant.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#2B2B2B]">{applicant.name}</p>
                        <p className="text-sm text-[#666666]">{applicant.role}</p>
                      </div>
                      <div className="px-3 py-1 bg-[#3F6EE6]/10 rounded-full">
                        <span className="text-sm font-medium text-[#3F6EE6]">{applicant.match}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-[#F8F8F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2B2B2B] mb-4">What Our Users Say</h2>
            <p className="text-lg text-[#666666]">Real stories from real people</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm card-hover"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                
                <p className="text-[#666666] mb-6 italic">"{testimonial.quote}"</p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#3F6EE6] to-[#6B8FF7] rounded-full flex items-center justify-center text-white font-medium">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">{testimonial.name}</p>
                    <p className="text-sm text-[#666666]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-[#F8F8F8] rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#3F6EE6] rounded-full blur-[100px] opacity-20" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#6B8FF7] rounded-full blur-[100px] opacity-20" />
            
            <div className="relative">
              <h2 className="text-4xl font-bold text-[#2B2B2B] mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-[#666666] mb-8">
                Join thousands of job seekers and employers who trust ReferralHub.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  onClick={onSignUpClick}
                  className="btn-primary text-lg px-8 py-4 animate-pulse-glow"
                >
                  Find Jobs
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  variant="outline"
                  onClick={onSignUpClick}
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Post a Job
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2B2B2B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#3F6EE6] rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">ReferralHub</span>
              </div>
              <p className="text-gray-400 mb-6">
                Connecting talent with opportunity through verified referrals.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                  <a 
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#3F6EE6] transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                {['About', 'Careers', 'Press', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Job Seekers</h4>
              <ul className="space-y-3">
                {['Browse Jobs', 'Job Alerts', 'Referrals', 'Companies'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                {['Help Center', 'Contact', 'FAQ'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">© 2024 ReferralHub. All rights reserved.</p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Cookies'].map((item) => (
                <a key={item} href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
