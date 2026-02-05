import { useState } from 'react';
import './App.css';
import { 
  LandingPage, 
  LoginSignUp, 
  RoleSelection, 
  CandidateOnboarding, 
  RefereeOnboarding,
  CandidateDashboard,
  RefereeDashboard,
  JobSearch,
  RefereeJobList,
  SubscriptionModal,
  NotificationContainer
} from './sections';
import type { Notification } from './types';

export type Screen = 
  | 'landing' 
  | 'login' 
  | 'role-selection' 
  | 'candidate-onboarding' 
  | 'referee-onboarding'
  | 'candidate-dashboard'
  | 'referee-dashboard'
  | 'job-search'
  | 'referee-job-list'
  | 'subscription';

export type UserRole = 'candidate' | 'referee' | 'both' | null;

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showSubscription, setShowSubscription] = useState(false);

  // Navigation handlers
  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const handleLogin = () => {
    navigateTo('role-selection');
    addNotification('success', 'Successfully logged in!');
  };

  const handleSignUp = () => {
    navigateTo('role-selection');
    addNotification('success', 'Account created successfully!');
  };

  const handleRoleSelect = (role: UserRole) => {
    setUserRole(role);
    if (role === 'candidate' || role === 'both') {
      navigateTo('candidate-onboarding');
    } else if (role === 'referee') {
      navigateTo('referee-onboarding');
    }
  };

  const handleOnboardingComplete = () => {
    if (userRole === 'candidate') {
      navigateTo('candidate-dashboard');
    } else if (userRole === 'referee') {
      navigateTo('referee-dashboard');
    } else if (userRole === 'both') {
      navigateTo('candidate-dashboard');
    }
    addNotification('success', 'Onboarding completed!');
  };

  const handleSwitchDashboard = () => {
    if (currentScreen === 'candidate-dashboard') {
      navigateTo('referee-dashboard');
    } else if (currentScreen === 'referee-dashboard') {
      navigateTo('candidate-dashboard');
    }
  };

  const addNotification = (type: Notification['type'], message: string) => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date(),
    };
    setNotifications(prev => [...prev, newNotification]);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      removeNotification(newNotification.id);
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const openSubscription = () => {
    setShowSubscription(true);
  };

  const closeSubscription = () => {
    setShowSubscription(false);
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return (
          <LandingPage 
            onSignUpClick={() => navigateTo('login')} 
          />
        );
      
      case 'login':
        return (
          <LoginSignUp 
            onLogin={handleLogin}
            onSignUp={handleSignUp}
            onBack={() => navigateTo('landing')}
          />
        );
      
      case 'role-selection':
        return (
          <RoleSelection 
            onSelectRole={handleRoleSelect}
            onBack={() => navigateTo('login')}
          />
        );
      
      case 'candidate-onboarding':
        return (
          <CandidateOnboarding 
            onComplete={handleOnboardingComplete}
            onBack={() => navigateTo('role-selection')}
          />
        );
      
      case 'referee-onboarding':
        return (
          <RefereeOnboarding 
            onComplete={handleOnboardingComplete}
            onBack={() => navigateTo('role-selection')}
          />
        );
      
      case 'candidate-dashboard':
        return (
          <CandidateDashboard 
            onNavigate={navigateTo}
            onSwitchRole={userRole === 'both' ? handleSwitchDashboard : undefined}
            onUpgrade={openSubscription}
            onNotification={addNotification}
          />
        );
      
      case 'referee-dashboard':
        return (
          <RefereeDashboard 
            onNavigate={navigateTo}
            onSwitchRole={userRole === 'both' ? handleSwitchDashboard : undefined}
            onUpgrade={openSubscription}
            onNotification={addNotification}
          />
        );
      
      case 'job-search':
        return (
          <JobSearch 
            onBack={() => navigateTo('candidate-dashboard')}
            onUpgrade={openSubscription}
            onNotification={addNotification}
          />
        );
      
      case 'referee-job-list':
        return (
          <RefereeJobList 
            onBack={() => navigateTo('referee-dashboard')}
            onNotification={addNotification}
          />
        );
      
      default:
        return <LandingPage onSignUpClick={() => navigateTo('login')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {renderScreen()}
      
      {/* Subscription Modal */}
      {showSubscription && (
        <SubscriptionModal 
          onClose={closeSubscription}
          onSelectTier={(tier) => {
            addNotification('success', `Upgraded to ${tier} plan!`);
            closeSubscription();
          }}
        />
      )}
      
      {/* Notification Container */}
      <NotificationContainer 
        notifications={notifications}
        onRemove={removeNotification}
      />
    </div>
  );
}

export default App;
