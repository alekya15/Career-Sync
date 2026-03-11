
import React, { useState } from 'react';
import { ChevronRight, Command, Zap, Globe, Users, Trophy, ArrowLeft, Eye, EyeOff, Mail, Lock } from 'lucide-react';

interface LandingPageProps {
  onJoin: (email?: string, isSignUp?: boolean) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onJoin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<'email' | 'password'>('email');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStep('password');
  };

  const handleLoginAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onJoin(email, false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white text-[11px] font-bold py-2 text-center tracking-widest uppercase px-4">
        Introducing Career Intelligence 3.0 — AI-Powered Placement Readiness
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-xl">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <div className="bg-slate-900 p-1.5 rounded-md text-white">
              <Command size={20} />
            </div>
            <span className="font-extrabold text-xl tracking-tighter text-slate-900">CareerTech</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-[13px] font-semibold text-slate-500">
            <button onClick={() => onJoin()} className="hover:text-slate-900 transition-colors">Resume Analyzer</button>
            <button onClick={() => onJoin()} className="hover:text-slate-900 transition-colors">Skills Portfolio</button>
            <button onClick={() => onJoin()} className="hover:text-slate-900 transition-colors">Opportunities</button>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => onJoin()} className="text-[13px] font-bold text-slate-600 hover:text-slate-900 px-3">Sign In</button>
            <button 
              onClick={() => onJoin(undefined, true)}
              className="px-5 py-2.5 text-[13px] font-bold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center px-6 pt-24 pb-32 text-center max-w-6xl mx-auto">
        <div className="group inline-flex items-center gap-2 px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-full mb-12 hover:bg-slate-100 transition-colors cursor-pointer">
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider">Announcement</span>
          <div className="w-px h-3 bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-600">Trusted by 50,000+ Students</span>
          <ChevronRight size={14} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tight leading-[0.95] mb-10 max-w-4xl">
          Your path to <span className="text-slate-400">career readiness.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-14 leading-relaxed font-medium">
          The first unified platform that maps your skills to real-world demand. Analyze your resume and find your perfect fit today.
        </p>

        {/* Login Flow Container */}
        <div className="w-full max-w-md mb-24">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xl">
            {step === 'email' ? (
              <form onSubmit={handleNext} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your professional email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  Login <ChevronRight size={18} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginAction} className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300 text-left">
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl mb-4">
                  <button type="button" onClick={() => setStep('email')} className="text-slate-400 hover:text-slate-900 transition-colors">
                    <ArrowLeft size={14} />
                  </button>
                  <span className="text-xs font-bold text-slate-500 truncate">{email}</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    autoFocus
                    placeholder="Enter password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Login"
                  )}
                </button>
              </form>
            )}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Don't have an account? <button onClick={() => onJoin(email, true)} className="text-indigo-600 font-bold hover:underline">Create account</button>
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-6xl">
          {[
            { icon: <Zap />, title: "Instant Audit", desc: "Get immediate feedback on your resume." },
            { icon: <Globe />, title: "Market Fit", desc: "Know exactly where you stand in the market." },
            { icon: <Users />, title: "Referral Network", desc: "Direct access to top hiring managers." },
            { icon: <Trophy />, title: "Skills Badge", desc: "Verify your skills with industry standards." }
          ].map((item, idx) => (
            <div key={idx} onClick={() => onJoin()} className="p-8 bg-white border border-slate-100 rounded-3xl text-left hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-12 px-6 border-t border-slate-100 bg-white flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto w-full text-[12px] font-semibold text-slate-400">
        <div className="flex items-center gap-3 text-slate-900 mb-6 md:mb-0">
          <div className="bg-slate-900 p-1.5 rounded text-white"><Command size={14} /></div>
          <span className="font-bold">CareerTech Labs.</span>
        </div>
        <div className="flex gap-10">
          <a href="#" className="hover:text-slate-900">Privacy</a>
          <a href="#" className="hover:text-slate-900">Security</a>
          <a href="#" className="hover:text-slate-900">Docs</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
