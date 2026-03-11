
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import PlacementDashboard from './components/PlacementDashboard';
import SkillSurvey from './components/SkillSurvey';
import PortalSelection from './components/PortalSelection';
import DeepDiveQuiz from './components/DeepDiveQuiz';
import ResumeUploadOnboarding from './components/ResumeUploadOnboarding';
import { PlacementReadinessReport, QuizResult } from './types';

type ViewState = 'landing' | 'login' | 'resume-upload' | 'portal-selection' | 'app' | 'deep-dive-quiz';
type UserRole = 'student' | 'placement' | null;

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [role, setRole] = useState<UserRole>(null);
  const [surveyReport, setSurveyReport] = useState<PlacementReadinessReport | null>(null);
  const [surveySkipped, setSurveySkipped] = useState(false);
  const [prefilledAuth, setPrefilledAuth] = useState<{ email?: string; isSignUp?: boolean }>({});

  const handleJoin = (email?: string, isSignUp?: boolean) => {
    setPrefilledAuth({ email, isSignUp });
    setView('login');
  };
  
  const handleAuthenticated = () => {
    setView('resume-upload');
  };

  const handleResumeUploadComplete = (report?: PlacementReadinessReport) => {
    if (report) {
       setSurveyReport(report);
    }
    setView('portal-selection');
  };

  const handleSelectRole = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setView('app');
  };

  const handleSurveyComplete = (report: PlacementReadinessReport | null) => {
    if (report) {
      setSurveyReport(report);
    } else {
      setSurveySkipped(true);
    }
  };

  const handleSignOut = () => {
    setRole(null);
    setView('landing');
    setSurveyReport(null);
    setSurveySkipped(false);
  };

  const handleCloseDashboard = () => {
    setView('landing');
  };

  const startDeepDive = () => {
    setView('deep-dive-quiz');
  };

  const handleQuizComplete = (results: QuizResult[]) => {
    console.log('Quiz Results:', results);
    setView('app');
  };

  if (view === 'landing') {
    return <LandingPage onJoin={handleJoin} />;
  }

  if (view === 'login') {
    return (
      <Login 
        onAuthenticated={handleAuthenticated} 
        onBack={() => setView('landing')} 
        initialEmail={prefilledAuth.email}
        initialIsSignUp={prefilledAuth.isSignUp}
      />
    );
  }

  if (view === 'resume-upload') {
    return (
      <ResumeUploadOnboarding 
        onComplete={handleResumeUploadComplete}
        onSkip={() => handleResumeUploadComplete()}
      />
    );
  }

  if (view === 'portal-selection') {
    return <PortalSelection onSelect={handleSelectRole} onBack={() => setView('login')} />;
  }

  if (view === 'deep-dive-quiz' && surveyReport) {
    return (
      <DeepDiveQuiz 
        topics={surveyReport.skillGaps} 
        onBack={() => setView('app')} 
        onComplete={handleQuizComplete} 
      />
    );
  }

  if (role === 'student') {
    if (!surveyReport && !surveySkipped) {
      return <SkillSurvey onComplete={handleSurveyComplete} />;
    }
    return (
      <StudentDashboard 
        report={surveyReport || undefined} 
        onSignOut={handleSignOut} 
        onClose={handleCloseDashboard} 
        onStartDeepDive={startDeepDive}
      />
    );
  }

  if (role === 'placement') {
    return <PlacementDashboard onSignOut={handleSignOut} onClose={handleCloseDashboard} />;
  }

  return <LandingPage onJoin={handleJoin} />;
};

export default App;
