
import React, { useState, useEffect } from 'react';
import { 
  Bell, Search, TrendingUp, FileText, 
  CheckCircle, ArrowRight, RefreshCw, Command, 
  Plus, MessageSquare, Sparkles, BrainCircuit, 
  LayoutDashboard, Briefcase, Settings, LogOut,
  ChevronRight, Calendar, Bookmark, Filter
} from 'lucide-react';
import GaugeChart from './GaugeChart';
import SkillRadarChart from './SkillRadarChart';
import { JobOpportunity, SkillProgress, CareerAdvice } from '../types';
import { analyzeCareerPath } from '../services/gemini';

const Dashboard: React.FC = () => {
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [advice, setAdvice] = useState<CareerAdvice | null>(null);

  // Added status and tags to satisfy the JobOpportunity type requirements from types.ts
  const jobs: JobOpportunity[] = [
    { id: '1', company: 'DeepScale AI', role: 'Staff Backend Engineer', matchPercentage: 94, status: 'Eligible', tags: ['Backend', 'AI'] },
    { id: '2', company: 'Loom', role: 'Product Lead (Growth)', matchPercentage: 88, status: 'Eligible', tags: ['Product', 'Growth'] },
    { id: '3', company: 'Vercel', role: 'Frontend Architect', matchPercentage: 81, status: 'Eligible', tags: ['Frontend', 'Architecture'] },
  ];

  const skillData: SkillProgress[] = [
    { subject: 'System Design', userScore: 88, industryAvg: 65, fullMark: 100 },
    { subject: 'Frontend', userScore: 92, industryAvg: 70, fullMark: 100 },
    { subject: 'DevOps', userScore: 45, industryAvg: 60, fullMark: 100 },
    { subject: 'AI Ops', userScore: 78, industryAvg: 50, fullMark: 100 },
    { subject: 'Product Management', userScore: 85, industryAvg: 75, fullMark: 100 },
  ];

  const fetchAIAdvice = async () => {
    setLoadingAdvice(true);
    try {
      const skills = skillData.map(s => s.subject);
      const res = await analyzeCareerPath(skills, "Lead Engineer");
      setAdvice(res);
    } catch (error) {
      console.error("Failed to fetch AI advice", error);
    } finally {
      setLoadingAdvice(false);
    }
  };

  useEffect(() => {
    fetchAIAdvice();
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F8FAFC]">
      {/* Sidebar - Pro SaaS Navigation */}
      <aside className="w-full md:w-64 border-r border-slate-200 bg-white/50 backdrop-blur-md flex flex-col z-20 sticky top-0 md:h-screen">
        <div className="px-6 py-8 flex items-center gap-3">
          <div className="bg-slate-900 p-2 rounded-lg text-white">
            <Command size={20} />
          </div>
          <span className="font-extrabold text-lg tracking-tighter">CareerTech</span>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Core</p>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg sidebar-active text-[13px] font-bold transition-all">
            <LayoutDashboard size={18} /> Overview
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 text-[13px] font-semibold transition-all">
            <Briefcase size={18} /> Market Explorer
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 text-[13px] font-semibold transition-all">
            <TrendingUp size={18} /> Benchmarks
          </button>
          
          <div className="pt-8">
            <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Intelligence</p>
            <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 text-[13px] font-semibold group transition-all">
              <div className="flex items-center gap-3"><BrainCircuit size={18} /> AI Coach</div>
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 text-[13px] font-semibold transition-all">
              <Calendar size={18} /> Schedule
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 text-[13px] font-semibold transition-all">
              <Bookmark size={18} /> Saved Roles
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
              <span className="text-[11px] font-bold text-slate-900">Career Pulse</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-tight mb-3">Market demand for AI Ops is up 12% this week.</p>
            <button className="text-[10px] font-black text-indigo-600 uppercase hover:underline">View Insight</button>
          </div>
          <button className="w-full flex items-center gap-3 px-3 py-3 mt-4 text-slate-500 hover:text-red-600 text-[13px] font-semibold transition-all">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Workspace */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Modern Header */}
        <header className="h-20 border-b border-slate-200 bg-white flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-3 text-[13px] font-semibold text-slate-400">
            <span>Career Strategy</span>
            <ChevronRight size={14} />
            <span className="text-slate-900">Main Dashboard</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900" size={16} />
              <input 
                type="text" 
                placeholder="Search resources, roles..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-[13px] focus:bg-white focus:ring-1 focus:ring-slate-300 w-80 transition-all font-medium" 
              />
            </div>
            
            <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
              <button className="relative p-2 text-slate-400 hover:text-slate-900 transition-all">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white"></span>
              </button>
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="text-right hidden sm:block">
                  <p className="text-[13px] font-bold text-slate-900 leading-none">Rahul Sharma</p>
                  <p className="text-[11px] font-semibold text-slate-400">Senior Dev Plan</p>
                </div>
                <img src="https://picsum.photos/seed/pro/100/100" className="w-9 h-9 rounded-full ring-1 ring-slate-200 group-hover:ring-slate-400 transition-all" alt="Profile" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 max-w-[1400px] w-full mx-auto space-y-10">
          {/* Quick Statistics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl pro-border shadow-sm">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Market Readiness</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">88.4</span>
                <span className="text-emerald-600 text-[11px] font-bold">+2.4%</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl pro-border shadow-sm">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Proposals</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">12</span>
                <span className="text-slate-400 text-[11px] font-bold">Stable</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl pro-border shadow-sm">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">AI Verified Skills</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">42</span>
                <span className="text-indigo-600 text-[11px] font-bold">Verified</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl pro-border shadow-sm">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Resume Health</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900">Strong</span>
                <span className="text-emerald-600 text-[11px] font-bold">Optimal</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            {/* Strategy Column */}
            <div className="xl:col-span-8 space-y-10">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Readiness Gauge */}
                <div className="bg-white p-8 rounded-2xl pro-border shadow-sm flex flex-col items-center">
                  <h3 className="w-full text-[11px] font-black text-slate-400 uppercase tracking-widest mb-10">Strategic Alignment</h3>
                  <GaugeChart score={88} label="Optimized" />
                  <p className="text-[13px] font-medium text-slate-500 mt-8 text-center px-4">Your current skill map is highly aligned with <span className="text-slate-900 font-bold">Senior Architect</span> requirements.</p>
                </div>

                {/* Radar Map */}
                <div className="bg-white p-8 rounded-2xl pro-border shadow-sm">
                   <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6">Competency Heatmap</h3>
                  <SkillRadarChart data={skillData} />
                </div>
              </div>

              {/* AI Strategic Intelligence Card */}
              <div className="bg-slate-900 rounded-[32px] p-10 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
                        <Sparkles size={22} className="text-indigo-300" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold tracking-tight">Strategy Assistant</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                          <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">Neural Analysis Active</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={fetchAIAdvice} className="p-2.5 hover:bg-white/10 rounded-xl transition-all">
                      <RefreshCw size={18} className={loadingAdvice ? 'animate-spin' : ''} />
                    </button>
                  </div>

                  {loadingAdvice ? (
                    <div className="space-y-6">
                      <div className="h-5 bg-white/5 rounded-full w-4/5 animate-pulse"></div>
                      <div className="h-5 bg-white/5 rounded-full w-2/3 animate-pulse"></div>
                      <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-white/5 rounded-2xl animate-pulse"></div>)}
                      </div>
                    </div>
                  ) : advice ? (
                    <div className="space-y-10">
                      <p className="text-lg font-medium text-slate-200 leading-relaxed max-w-2xl italic border-l-4 border-indigo-500 pl-8">
                        "{advice.summary}"
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {advice.actionPoints.map((point, idx) => (
                          <div key={idx} className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                            <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                            <span className="text-[13px] font-semibold text-slate-200 leading-snug">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-12 text-center">
                      <BrainCircuit size={48} className="text-slate-700 mb-4" />
                      <p className="text-slate-400 font-medium mb-8">Generate a deep analysis of your current market value.</p>
                      <button onClick={fetchAIAdvice} className="px-8 py-3.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30">
                        Map Career Growth
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Marketplace Column */}
            <div className="xl:col-span-4 space-y-10">
              {/* Job Marketplace Card */}
              <div className="bg-white rounded-2xl pro-border shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Market Matches</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-slate-50 rounded text-slate-400"><Filter size={14} /></button>
                    <button className="p-1.5 hover:bg-slate-50 rounded text-slate-400"><Plus size={14} /></button>
                  </div>
                </div>
                <div className="divide-y divide-slate-100">
                  {jobs.map((job) => (
                    <div key={job.id} className="p-6 hover:bg-slate-50 transition-colors group cursor-pointer">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-[13px]">
                            {job.company.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-[14px] font-bold text-slate-900">{job.role}</h4>
                            <p className="text-[11px] font-semibold text-slate-500">{job.company}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-black px-2 py-1 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">
                          {job.matchPercentage}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-4">
                        <div className="flex gap-2">
                           <span className="text-[9px] font-black uppercase text-slate-400 bg-slate-100 px-2 py-0.5 rounded">Remote</span>
                           <span className="text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">Staff Level</span>
                        </div>
                        <ArrowRight size={14} className="text-slate-300 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full py-4 text-[12px] font-bold text-slate-900 hover:bg-slate-50 transition-colors border-t border-slate-100">
                  Explore Marketplace
                </button>
              </div>

              {/* Documentation / Resume Health */}
              <div className="bg-white p-8 rounded-2xl pro-border shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                    <FileText size={18} />
                  </div>
                  <h3 className="text-[14px] font-bold text-slate-900">Optimization Report</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wider">
                      <span>ATS Visibility</span>
                      <span className="text-slate-900">92%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-900 w-[92%] rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wider">
                      <span>Skill Density</span>
                      <span className="text-slate-900">78%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 w-[78%] rounded-full"></div>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-10 py-3 bg-slate-900 text-white text-[12px] font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
                  Download Full Audit
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Floating Support Hub */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 ring-4 ring-white">
        <MessageSquare size={20} />
      </button>
    </div>
  );
};

export default Dashboard;
