
import React, { useState } from 'react';
import { ChevronRight, BrainCircuit, Code, Sparkles, Send, Loader2, X } from 'lucide-react';
import { analyzeSurveyResults } from '../services/gemini';
import { PlacementReadinessReport } from '../types';

interface SkillSurveyProps {
  onComplete: (report: PlacementReadinessReport | null) => void;
}

const SkillSurvey: React.FC<SkillSurveyProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [answers, setAnswers] = useState({
    languages: '',
    experience: '',
    projects: '',
    careerGoal: ''
  });

  const steps = [
    { id: 1, question: "Which programming languages are you most comfortable with?", icon: <Code />, field: 'languages' },
    { id: 2, question: "How would you describe your experience with data structures and algorithms?", icon: <BrainCircuit />, field: 'experience' },
    { id: 3, question: "Tell us about a technical project you're proud of.", icon: <Sparkles />, field: 'projects' },
    { id: 4, question: "What is your target role for placements? (e.g. SDE, Data Analyst)", icon: <Send />, field: 'careerGoal' },
  ];

  const currentStep = steps.find(s => s.id === step);

  const next = async () => {
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      setIsAnalyzing(true);
      const report = await analyzeSurveyResults(answers);
      onComplete(report);
      setIsAnalyzing(false);
    }
  };

  const handleSkip = () => {
    onComplete(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white overflow-hidden relative">
      {/* Skip Button - Prominent for User Experience */}
      <button 
        onClick={handleSkip}
        className="absolute top-10 right-10 flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all group z-50"
      >
        Skip Diagnostic <X size={16} className="group-hover:rotate-90 transition-transform" />
      </button>

      <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
        <div 
          className="h-full bg-indigo-500 transition-all duration-500" 
          style={{ width: `${(step / steps.length) * 100}%` }}
        />
      </div>

      <div className="w-full max-w-2xl relative">
        <div className="mb-12 flex items-center gap-4 text-indigo-400">
          <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
            {currentStep?.icon}
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Diagnostic Phase {step} / {steps.length}</span>
        </div>

        <h2 className="text-4xl font-extrabold mb-8 tracking-tight leading-tight">
          {isAnalyzing ? "Calculating your placement readiness..." : currentStep?.question}
        </h2>

        {isAnalyzing ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <Loader2 size={80} className="text-indigo-500 animate-spin mb-8" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Sparkles size={24} className="text-white animate-pulse" />
              </div>
            </div>
            <p className="text-slate-400 text-lg font-medium animate-pulse text-center">Processing answers against 500+ placement cycles...</p>
          </div>
        ) : (
          <>
            <textarea
              autoFocus
              value={answers[currentStep?.field as keyof typeof answers]}
              onChange={(e) => setAnswers({...answers, [currentStep!.field]: e.target.value})}
              placeholder="Start typing..."
              className="w-full h-48 bg-white/5 border border-white/10 rounded-[32px] p-8 text-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all resize-none mb-10"
            />

            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <p className="text-slate-500 text-sm font-medium">Input will be processed by Gemini AI</p>
                <p className="text-indigo-500 text-xs font-bold mt-1 uppercase tracking-widest">+15% analysis accuracy boost</p>
              </div>
              <button 
                onClick={next}
                className="px-10 py-4 bg-white text-slate-900 font-black rounded-2xl hover:bg-indigo-500 hover:text-white transition-all flex items-center gap-3 group shadow-2xl shadow-white/5 uppercase text-xs tracking-widest"
              >
                {step === steps.length ? "Finish Diagnostic" : "Next Phase"}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </>
        )}
      </div>
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-slate-400/5 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
};

export default SkillSurvey;
