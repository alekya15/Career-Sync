
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Command, Eye, EyeOff, Loader2 } from 'lucide-react';

interface LoginProps {
  onAuthenticated: () => void;
  onBack: () => void;
  initialEmail?: string;
  initialIsSignUp?: boolean;
}

const Login: React.FC<LoginProps> = ({ onAuthenticated, onBack, initialEmail, initialIsSignUp }) => {
  const [email, setEmail] = useState(initialEmail || '');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(initialIsSignUp || false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialEmail) setEmail(initialEmail);
    if (initialIsSignUp !== undefined) setIsSignUp(initialIsSignUp);
  }, [initialEmail, initialIsSignUp]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const endpoint = isSignUp ? '/api/auth/register' : '/api/auth/login';
      const payload = isSignUp ? { name, email, password } : { email, password };
      
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Save user session
      localStorage.setItem('user', JSON.stringify(data));
      onAuthenticated();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-200 rounded-full blur-[120px]"></div>
      </div>

      <button 
        onClick={onBack}
        className="absolute top-10 left-10 flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors z-20"
      >
        <ArrowLeft size={16} /> Back to Home
      </button>

      <div className="w-full max-w-xl z-10">
        <div className="bg-white p-12 rounded-[48px] border border-slate-200 shadow-2xl relative">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="bg-slate-900 p-3 rounded-2xl text-white mb-6">
              <Command size={28} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              {isSignUp ? "Create your account" : "Welcome back"}
            </h2>
            <p className="text-slate-500 font-medium">Enter your credentials to access CareerTech</p>
          </div>

          <form onSubmit={handleAuth} className="space-y-8">
            <div className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Full Name</label>
                  <input 
                    type="text" 
                    required={isSignUp}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600/30 transition-all font-medium"
                  />
                </div>
              )}
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Professional Email</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600/30 transition-all font-medium"
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600/30 transition-all font-medium"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-900/10 uppercase text-xs tracking-[0.2em]"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : (isSignUp ? "Create Account" : "Login")}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[11px] font-black text-indigo-600 uppercase tracking-widest hover:underline"
            >
              {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Create one"}
            </button>
          </div>
        </div>
        
        <p className="mt-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
          Secure enterprise authentication layer &bull; encrypted session
        </p>
      </div>
    </div>
  );
};

export default Login;
