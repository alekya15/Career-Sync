import React, { useState, useRef } from 'react';
import { Upload, ChevronRight, Loader2, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { PlacementReadinessReport } from '../types';

interface ResumeUploadOnboardingProps {
  onComplete: (report?: PlacementReadinessReport) => void;
  onSkip: () => void;
}

const ResumeUploadOnboarding: React.FC<ResumeUploadOnboardingProps> = ({ onComplete, onSkip }) => {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [mockScore, setMockScore] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStep('analyzing');
      
      // Simulate Backend/AI Processing
      setTimeout(() => {
        const generatedScore = Math.floor(Math.random() * 20) + 70; // 70-90
        setMockScore(generatedScore);
        setStep('results');
      }, 3000);
    }
  };

  const handleContinue = () => {
    // Generate a mock report based on the resume upload to pass down
    const mockReport: PlacementReadinessReport = {
      score: mockScore || 75,
      readinessLevel: 'Strong',
      skillGaps: ['System Design', 'Cloud Deployment'],
      recommendedSkills: ['Backend Developer', 'Full Stack Engineer'],
      analysis: 'Based on your resume, your technical foundation is solid. To maximize placement chances, focus on System Design principles.'
    };
    onComplete(mockReport);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-2xl z-10">
        <div className="bg-white p-12 rounded-[48px] border border-slate-200 shadow-2xl relative overflow-hidden">
          
          {step === 'upload' && (
            <div className="flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
               <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600 mb-8 mt-4">
                 <Sparkles size={32} />
               </div>
               <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">
                 Upload your Resume
               </h2>
               <p className="text-slate-500 font-medium mb-12 max-w-md">
                 Let our AI immediately analyze your resume to calculate your baseline placement readiness score and build your personalized roadmap.
               </p>

               <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
               
               <div 
                 onClick={() => fileInputRef.current?.click()}
                 className="w-full border-2 border-dashed border-indigo-200 rounded-[32px] p-12 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50/50 transition-all group mb-8 bg-slate-50/50"
               >
                  <div className="w-20 h-20 bg-white shadow-xl rounded-full flex items-center justify-center text-indigo-600 mb-6 group-hover:-translate-y-2 transition-transform">
                    <Upload size={32} />
                  </div>
                  <p className="font-black text-slate-700 mb-2">Click to browse or drag & drop</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">PDF, DOC, DOCX up to 5MB</p>
               </div>

               <button onClick={onSkip} className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">
                 Skip for now
               </button>
            </div>
          )}

          {step === 'analyzing' && (
            <div className="flex flex-col items-center text-center py-12 animate-in fade-in">
              <div className="relative mb-12 mt-8">
                <div className="w-32 h-32 border-4 border-indigo-100 rounded-full border-t-indigo-600 animate-spin"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600">
                  <Sparkles size={32} className="animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">Analyzing Resume...</h2>
              <p className="text-slate-500 font-medium">Extracting skills, evaluating formatting, and calculating your ATS readiness.</p>
            </div>
          )}

          {step === 'results' && (
            <div className="flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-8">
              <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-8 mt-4">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Analysis Complete!</h2>
              <p className="text-slate-500 font-medium mb-10">We've extracted your profile data.</p>
              
              <div className="w-full bg-slate-50 border border-slate-100 rounded-[32px] p-8 mb-10 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 rounded-bl-[100px] opacity-5"></div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Initial Readiness Score</h4>
                
                <div className="flex items-end gap-4 mb-2">
                  <span className="text-6xl font-black text-indigo-600 tracking-tighter">{mockScore}</span>
                  <span className="text-2xl font-bold text-slate-400 mb-2">/ 100</span>
                </div>
                <p className="text-sm font-bold text-slate-600">Great start! You are well on your way to being industry-ready.</p>
              </div>

              <button 
                onClick={handleContinue}
                className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/20 transition-all flex items-center justify-center gap-3"
              >
                Continue to Dashboard <ArrowRight size={18} />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ResumeUploadOnboarding;
