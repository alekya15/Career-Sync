import React, { 
  useRef, useState, useEffect 
} from 'react';
import { 
  LayoutDashboard, Briefcase, TrendingUp, Settings, 
  Bell, Search, MessageSquare, Plus, FileText,
  ArrowRight, CheckCircle, Sparkles, BrainCircuit,
  Trophy, Target, Rocket, GraduationCap, AlertCircle,
  BarChart3, ShieldCheck, Code, LogOut, X, Info,
  User, BookOpen, AlertTriangle, Upload, Trash2, Edit3,
  MapPin, Clock, Banknote, Calendar, ChevronRight,
  Loader2, Filter, Save, RotateCcw, Zap, Star, Flame,
  ExternalLink, PlayCircle, Book, Send, HelpCircle,
  HelpCircle as QuestionIcon
} from 'lucide-react';
import GaugeChart from './GaugeChart';
import { Skill, PlacementReadinessReport, JobOpportunity, InterviewFAQ } from '../types';

interface StudentDashboardProps {
  report?: PlacementReadinessReport;
  onSignOut: () => void;
  onClose: () => void;
  onStartDeepDive: () => void;
}

interface QuizQuestion {
  type?: 'mcq' | 'coding';
  question: string;
  options: string[];
  correctAnswer: number | string;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ report, onSignOut, onClose, onStartDeepDive }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'skills' | 'opportunities' | 'resume' | 'learning'>('dashboard');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeStep, setResumeStep] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [selectedJob, setSelectedJob] = useState<JobOpportunity | null>(null);
  const [isApplied, setIsApplied] = useState(false);

  // AI Tutor State
  const [chatInput, setChatInput] = useState('');
  const [userName, setUserName] = useState('');
  const [readinessScore, setReadinessScore] = useState(0);

  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hey! I'm your AI Career Tutor. Ask me anything about your roadmap, interview prep, or how to bridge your skill gaps." }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const [quizActive, setQuizActive] = useState(false);
  const [quizSetupActive, setQuizSetupActive] = useState(false);
  const [quizDifficulty, setQuizDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [quizFormat, setQuizFormat] = useState<'Mixed' | 'MCQ' | 'Coding'>('Mixed');
  const [currentQuizSkill, setCurrentQuizSkill] = useState<Skill | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<(number | string)[]>([]);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [quizResult, setQuizResult] = useState<{score: number, oldLevel: number, newLevel: number} | null>(null);
  const [codingAnswer, setCodingAnswer] = useState('');

  // Skill Portfolio State
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loadingSkills, setLoadingSkills] = useState(true);


  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', level: 50, category: 'Programming' });
  const [expandedRoadmap, setExpandedRoadmap] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, string[]>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    // Fetch dynamic skills from backend if the user is authenticated via local storage
    const fetchSkills = async () => {
      try {
        setLoadingSkills(true);
        const userStr = localStorage.getItem('user');
        if (userStr) {
           const user = JSON.parse(userStr);
           if (user.name) {
              setUserName(user.name);
              setChatMessages([{ role: 'ai', text: `Hey ${user.name}! I'm your AI Career Tutor. Ask me anything about your roadmap, interview prep, or how to bridge your skill gaps.` }]);
           }
           const response = await fetch(`http://localhost:5000/api/student/skills?email=${user.email}`);
           if (response.ok) {
             const data = await response.json();
             setReadinessScore(data.readinessScore || 0);
             if (data.skills && data.skills.length > 0) {
                setSkills(data.skills);
             } else {
                // Fallback mocked skills for empty newly registered students
                setSkills([
                  { id: 'm1', name: 'HTML', level: 40, category: 'Web Development' },
                  { id: 'm2', name: 'CSS', level: 40, category: 'Web Development' },
                  { id: 'm3', name: 'Communication', level: 50, category: 'Soft Skills' }
                ]);
             }
           }
        }
      } catch (err) {
        console.error("Failed to fetch skills", err);
      } finally {
        setLoadingSkills(false);
      }
    };
    fetchSkills();
  }, []);

  const jobs: JobOpportunity[] = [
    { 
      id: '1', 
      company: "Udemy", 
      role: "Web Development Bootcamp", 
      matchPercentage: 70, 
      status: 'Eligible', 
      type: 'Internship', 
      tags: ['SDE', 'Bootcamp'], 
      location: 'Online',
      duration: '3 months',
      stipend: 'Free with scholarship',
      deadline: '12/31/2026',
      description: 'Complete MERN stack development certification program. Focuses on building production-ready applications with React, Node.js and MongoDB.',
      requirements: ['JavaScript', 'React', 'MongoDB', 'Express']
    },
    { id: '2', company: "TCS", role: "CodeVita Hackathon", matchPercentage: 95, status: 'Eligible', type: 'Hackathon', tags: ['Hackathon', 'Prize'], location: 'Online', duration: '1 week', stipend: 'Prizes up to $10,000', deadline: '11/15/2025' },
    { id: '3', company: "Microsoft", role: "Backend Developer", matchPercentage: 78, status: 'Skill Gap', type: 'Job', tags: ['Full-time', 'C#'], location: 'Hyderabad', duration: 'Full-time', stipend: 'Competitive Market Pay', deadline: 'Open' }
  ];

  const roadmaps = [
    { 
      id: 'fs-roadmap',
      title: 'Full Stack Web Developer', 
      steps: ['Master HTML/CSS/JS', 'Learn React or Vue', 'Understand Node.js/Express', 'Database (SQL & NoSQL)', 'Cloud Deployment'],
      resources: [
        { name: 'W3Schools: React Tutorial', link: 'https://www.w3schools.com/react/', site: 'W3Schools' },
        { name: 'GFG: MERN Stack Roadmap', link: 'https://www.geeksforgeeks.org/mern-stack-roadmap/', site: 'GeeksForGeeks' },
        { name: 'GFG: Node.js Tutorials', link: 'https://www.geeksforgeeks.org/nodejs/', site: 'GeeksForGeeks' }
      ],
      faqs: [
        { company: 'Amazon', year: '2024', question: 'Explain the Virtual DOM in React.' },
        { company: 'Google', year: '2023', question: 'What is the Event Loop in JavaScript?' },
        { company: 'Meta', year: '2024', question: 'Difference between REST and GraphQL.' }
      ]
    },
    { 
      id: 'ds-roadmap',
      title: 'Data Structures & Algorithms (DSA)', 
      steps: ['Basic Operations', 'Arrays & Lists', 'Trees & Graphs', 'Dynamic Programming', 'Competitive Programming'],
      resources: [
        { name: 'GFG: DSA Roadmap', link: 'https://www.geeksforgeeks.org/complete-roadmap-to-learn-dsa-from-scratch/', site: 'GeeksForGeeks' },
        { name: 'W3Schools: Data Structures', link: 'https://www.w3schools.com/dsa/', site: 'W3Schools' }
      ],
      faqs: [
        { company: 'Microsoft', year: '2023', question: 'Find the longest palindromic substring.' },
        { company: 'Adobe', year: '2024', question: 'How to detect a cycle in a linked list?' }
      ]
    }
  ];

  const handleAskTutor = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userMsg
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get answer from AI');
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, { role: 'ai', text: data.answer || "I'm sorry, I missed that. Can you repeat?" }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'ai', text: "Connection error. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const openQuizSetup = (skill: Skill) => {
    setCurrentQuizSkill(skill);
    setQuizSetupActive(true);
  };

  const startQuiz = async () => {
    if (!currentQuizSkill) return;
    setQuizSetupActive(false);
    setQuizActive(true);
    setIsGeneratingQuiz(true);
    setQuizQuestions([]);
    setCurrentQuestionIdx(0);
    setQuizAnswers([]);
    setQuizResult(null);
    setCodingAnswer('');

    try {
      const response = await fetch('http://localhost:5000/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillName: currentQuizSkill.name,
          difficulty: quizDifficulty,
          format: quizFormat
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate quiz');
      }

      const parsed = await response.json();
      setQuizQuestions(parsed);
    } catch (e) {
      console.error(e);
      setQuizActive(false);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleAnswerSubmit = (ans: number | string) => {
    const newAnswers = [...quizAnswers, ans];
    setQuizAnswers(newAnswers);
    setCodingAnswer(''); // reset

    if (currentQuestionIdx < quizQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Calculate Score
      let score = 0;
      newAnswers.forEach((answerStrOrNum, i) => {
        const q = quizQuestions[i];
        if (q.type === 'mcq') {
           if (answerStrOrNum === q.correctAnswer) score++;
        } else {
           // For coding, simple keyword check
           const expected = String(q.correctAnswer).toLowerCase().trim();
           const actual = String(answerStrOrNum).toLowerCase().trim();
           if (actual.includes(expected) || actual.length > 20) score++; // Forgive easily if they wrote code
        }
      });
      const scorePct = (score / quizQuestions.length) * 100;
      const oldLevel = currentQuizSkill!.level;
      
      // Update logic based on difficulty
      let multiplier = quizDifficulty === 'Hard' ? 1.5 : quizDifficulty === 'Medium' ? 1.0 : 0.5;
      let boostMatch = scorePct >= 60 ? ((scorePct - 50) / 4) * multiplier : - (5 * multiplier);
      let newLevel = Math.max(0, Math.min(100, Math.round(oldLevel + boostMatch)));
      
      setQuizResult({ score: Math.round(scorePct), oldLevel, newLevel });
      setSkills(skills.map(s => s.id === currentQuizSkill!.id ? { ...s, level: newLevel } : s));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFile(file);
      setResumeStep('analyzing');
      setTimeout(() => setResumeStep('results'), 3000);
    }
  };

  const toggleEditSkill = (id: string) => setEditingSkillId(editingSkillId === id ? null : id);
  const updateSkill = (id: string, updates: Partial<Skill>) => setSkills(skills.map(s => s.id === id ? { ...s, ...updates } : s));
  const deleteSkill = (id: string) => setSkills(skills.filter(s => s.id !== id));

  const toggleStep = (roadmapId: string, step: string) => {
    setCompletedSteps(prev => {
      const currentSteps = prev[roadmapId] || [];
      if (currentSteps.includes(step)) {
        return { ...prev, [roadmapId]: currentSteps.filter(s => s !== step) };
      } else {
        return { ...prev, [roadmapId]: [...currentSteps, step] };
      }
    });
  };

  const renderDashboard = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-8">
           <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-indigo-600"></div>
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-12">Readiness Score</h3>
              <GaugeChart score={readinessScore} label={readinessScore > 75 ? "Strong" : readinessScore > 50 ? "Solid" : "Needs Work"} />
              <div className="mt-10 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
                 {readinessScore > 75 ? "Industry Ready" : readinessScore > 50 ? "Interview Prep" : "Skill Building"}
              </div>
           </div>

           <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-8 rounded-[40px] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-700"><Target size={160} /></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md"><Zap size={18} fill="white" /></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-100">🚀 Next Recommended Action</span>
                </div>
                <h4 className="text-2xl font-black mb-6 leading-tight">Improve SQL Optimization to unlock 12 new job matches</h4>
                <button onClick={() => setActiveTab('learning')} className="w-full py-4 bg-white text-indigo-600 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-xl">
                  [ Start SQL Learning Path ]
                </button>
              </div>
           </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-8">
           {/* Original AI Insights Content kept */}
            <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between">
              <div className="relative z-10">
                 <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white/10 rounded-2xl border border-white/10 text-indigo-300"><BrainCircuit size={28} /></div>
                      <div>
                        <h3 className="text-2xl font-black tracking-tight">AI Career Insights</h3>
                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Profile Analysis Result</p>
                      </div>
                    </div>
                    {report && report.skillGaps.length > 0 && (
                      <button 
                        onClick={onStartDeepDive}
                        className="px-6 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20"
                      >
                        <Code size={14} /> Start Technical Challenge
                      </button>
                    )}
                 </div>
                 <p className="text-xl font-medium text-slate-200 leading-relaxed italic border-l-4 border-indigo-500 pl-8 mb-6">
                    {report?.analysis || '"Your technical foundation is strong. We suggest pivoting towards Backend Developer roles. Your current skill gap for SDE-1 is only 15%."'}
                 </p>
                 {report && report.skillGaps.length > 0 && (
                   <div className="flex flex-wrap gap-2 mb-8 pl-8">
                     {report.skillGaps.map((gap, i) => (
                       <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                         {gap}
                       </span>
                     ))}
                   </div>
                 )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                 <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all cursor-pointer" onClick={() => setActiveTab('opportunities')}>
                    <div className="flex items-center gap-2 mb-2"><Flame size={14} className="text-orange-400" /><span className="text-[10px] font-black uppercase text-slate-400">Total Matches</span></div>
                    <p className="text-3xl font-black text-white">18 Jobs</p>
                 </div>
                 <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all cursor-pointer" onClick={() => setActiveTab('opportunities')}>
                    <div className="flex items-center gap-2 mb-2"><Star size={14} className="text-indigo-400" /><span className="text-[10px] font-black uppercase text-slate-400">High-Match</span></div>
                    <p className="text-3xl font-black text-indigo-400">5 (80%+)</p>
                 </div>
                 <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all cursor-pointer" onClick={() => setActiveTab('learning')}>
                    <div className="flex items-center gap-2 mb-2"><AlertCircle size={14} className="text-amber-400" /><span className="text-[10px] font-black uppercase text-slate-400">Action Required</span></div>
                    <p className="text-3xl font-black text-amber-400">3 Upgrade</p>
                 </div>
              </div>
           </div>

           {/* AI Tutor Integration (Added without changing content) */}
           <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm p-10 flex flex-col h-[400px]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600"><HelpCircle size={24} /></div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Placement Tutor</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ask anything about your career path</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2 scrollbar-hide">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-4 rounded-3xl text-[13px] font-medium leading-relaxed ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-600 rounded-tl-none border border-slate-200'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && <div className="text-[11px] font-bold text-slate-400 animate-pulse italic">Tutor is thinking...</div>}
                <div ref={chatEndRef} />
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskTutor()}
                  placeholder="Ask a question..."
                  className="flex-1 px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-indigo-600 transition-all"
                />
                <button 
                  onClick={handleAskTutor}
                  className="p-3.5 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
                >
                  <Send size={20} />
                </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderSkillsPortfolio = () => (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Skills Portfolio</h2>
        <button onClick={() => setShowAddSkill(true)} className="flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-2xl font-black text-[12px] uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:scale-105 transition-all">
          <Plus size={18} /> Add Skill
        </button>
      </div>

      {showAddSkill && (
        <div className="p-8 bg-white border border-indigo-100 rounded-[32px] shadow-2xl animate-in slide-in-from-top-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <input className="px-6 py-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" placeholder="Skill Name" value={newSkill.name} onChange={e => setNewSkill({...newSkill, name: e.target.value})} />
            <input type="number" className="px-6 py-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" placeholder="Level %" value={newSkill.level} onChange={e => setNewSkill({...newSkill, level: parseInt(e.target.value)})} />
            <select className="px-6 py-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" value={newSkill.category} onChange={e => setNewSkill({...newSkill, category: e.target.value})}>
              <option>Programming</option><option>Web Development</option><option>Database</option><option>Soft Skills</option><option>Tools</option><option>AI/ML</option>
            </select>
          </div>
          <div className="flex gap-4 mt-6">
            <button onClick={() => { setSkills([...skills, { ...newSkill, id: Date.now().toString() }]); setShowAddSkill(false); }} className="flex-1 py-4 bg-indigo-600 text-white font-black rounded-2xl uppercase tracking-widest">Save Skill</button>
            <button onClick={() => setShowAddSkill(false)} className="px-10 py-4 border border-slate-200 rounded-2xl text-slate-400 font-black uppercase tracking-widest">Cancel</button>
          </div>
        </div>
      )}

      {/* Quiz UI (Overlay) */}
      {(quizActive || quizSetupActive) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden relative p-10">
            {quizSetupActive ? (
              <div className="text-center py-6 animate-in slide-in-from-bottom-4">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
                  <Flame size={40} />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">Quiz Setup</h3>
                <p className="text-slate-500 font-medium mb-6">Customize your quiz for {currentQuizSkill?.name}.</p>
                
                <div className="mb-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Question Format</h4>
                  <div className="flex gap-4 justify-center">
                    {['Mixed', 'MCQ', 'Coding'].map((fmt) => (
                      <button 
                        key={fmt}
                        onClick={() => setQuizFormat(fmt as any)}
                        className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${quizFormat === fmt ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'}`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Difficulty Level</h4>
                  <div className="flex gap-4 justify-center">
                    {['Easy', 'Medium', 'Hard'].map((diff) => (
                      <button 
                        key={diff}
                        onClick={() => setQuizDifficulty(diff as any)}
                        className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${quizDifficulty === diff ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'}`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setQuizSetupActive(false)} className="flex-1 py-4 border border-slate-200 rounded-2xl font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 transition-colors">Cancel</button>
                  <button onClick={startQuiz} className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-colors">Start Quiz</button>
                </div>
              </div>
            ) : isGeneratingQuiz ? (
              <div className="flex flex-col items-center py-12">
                <Loader2 className="animate-spin text-indigo-600 mb-6" size={60} />
                <h3 className="text-2xl font-black text-slate-900">Generating Quiz...</h3>
                <p className="text-slate-500 font-medium">AI is crafting 5 placement-ready questions for {currentQuizSkill?.name}.</p>
              </div>
            ) : quizResult ? (
              <div className="text-center py-6">
                <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-8 text-indigo-600">
                  <Trophy size={48} />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">Quiz Complete!</h3>
                <p className="text-slate-500 font-medium mb-8">You scored {quizResult.score}% on {currentQuizSkill?.name}.</p>
                
                <div className="flex items-center justify-center gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-10">
                   <div className="text-center">
                     <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Old Level</p>
                     <p className="text-2xl font-black text-slate-400">{quizResult.oldLevel}%</p>
                   </div>
                   <ArrowRight className="text-indigo-600" />
                   <div className="text-center">
                     <p className="text-[10px] font-black text-slate-400 uppercase mb-1">New Level</p>
                     <p className="text-4xl font-black text-indigo-600">{quizResult.newLevel}%</p>
                   </div>
                </div>

                <button onClick={() => setQuizActive(false)} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest">Close Result</button>
              </div>
            ) : quizQuestions.length === 0 ? (
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
                  <AlertTriangle size={40} />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">Generation Failed</h3>
                <p className="text-slate-500 font-medium mb-8">The AI could not generate the questions for this criteria. Please try again or change the format/difficulty.</p>
                <div className="flex gap-4">
                  <button onClick={() => setQuizActive(false)} className="flex-1 py-4 border border-slate-200 rounded-2xl font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 transition-colors">Close</button>
                  <button onClick={startQuiz} className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-colors">Retry</button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-10">
                   <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest px-4 py-1.5 bg-indigo-50 rounded-xl">Question {currentQuestionIdx + 1} of {quizQuestions.length}</span>
                   <button onClick={() => setQuizActive(false)} className="p-2 text-slate-400 hover:text-slate-900"><X size={20}/></button>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-8 leading-tight">{quizQuestions[currentQuestionIdx].question}</h3>
                {quizQuestions[currentQuestionIdx].type === 'coding' ? (
                  <div className="space-y-4 animate-in slide-in-from-right-4">
                    <textarea 
                      value={codingAnswer}
                      onChange={(e) => setCodingAnswer(e.target.value)}
                      placeholder="Write your code or answer here..."
                      className="w-full h-40 p-5 bg-slate-900 text-indigo-300 font-mono text-sm rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 resize-none"
                    />
                    <button 
                      onClick={() => handleAnswerSubmit(codingAnswer)}
                      disabled={!codingAnswer.trim()}
                      className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                      Submit Code
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 animate-in slide-in-from-right-4">
                    {quizQuestions[currentQuestionIdx].options.map((opt, i) => (
                      <button 
                        key={i} 
                        onClick={() => handleAnswerSubmit(i)}
                        className="w-full text-left p-5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-white hover:border-indigo-600 hover:shadow-lg transition-all"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loadingSkills ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-[32px] border border-slate-200 animate-pulse">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Loading your dynamic skill profile...</p>
          </div>
        ) : skills.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-white rounded-[32px] border border-slate-200">
            <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">No skills mapped yet. Add some to get started or upload your resume!</p>
          </div>
        ) : (
          skills.map((skill) => (
            <div key={skill.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm group hover:border-indigo-600 hover:shadow-xl transition-all relative">
              <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => toggleEditSkill(skill.id)} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors bg-slate-50 rounded-lg"><Edit3 size={14} /></button>
                <button onClick={() => deleteSkill(skill.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors bg-slate-50 rounded-lg"><Trash2 size={14} /></button>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-black text-slate-900">{skill.name}</h4>
                <span className="text-sm font-bold text-indigo-600">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full mb-8 overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full transition-all duration-700" style={{ width: `${skill.level}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="inline-block px-3 py-1 bg-slate-50 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-400 border border-slate-100">
                  {skill.category}
                </div>
                <button 
                  onClick={() => openQuizSetup(skill)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-600/20"
                >
                  Take Quiz
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderResumeAnalyzer = () => {
    if (resumeStep !== 'results') {
      return (
        <div className="min-h-[600px] flex flex-col items-center justify-center animate-in fade-in duration-500">
           <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
           <div 
             onClick={() => fileInputRef.current?.click()}
             className="bg-white p-20 rounded-[60px] border-2 border-dashed border-slate-200 flex flex-col items-center text-center max-w-2xl w-full group hover:border-indigo-600 transition-all cursor-pointer shadow-sm"
           >
              <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform"><Upload size={48} /></div>
              <h2 className="text-3xl font-black text-slate-900 mb-4">Upload Resume</h2>
              <p className="text-slate-500 font-medium mb-10 leading-relaxed">Let Gemini AI scan your actual resume file for keywords, formatting, and placement metrics.</p>
              <div className="px-12 py-5 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl shadow-indigo-600/20 hover:bg-slate-900 transition-all flex items-center gap-3">
                 Select Document <ChevronRight size={18} />
              </div>
           </div>
        </div>
      );
    }

    return (
      <div className="space-y-10 animate-in fade-in duration-700">
         <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
               <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full transform -rotate-90">
                     <circle cx="50" cy="50" r="45" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                     <circle cx="50" cy="50" r="45" fill="none" stroke="#4f46e5" strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (0.75 * 283)} strokeLinecap="round" />
                  </svg>
                  <span className="text-3xl font-black">75%</span>
               </div>
               <div>
                  <h2 className="text-2xl font-black text-slate-900">ATS Score: Optimal</h2>
                  <p className="text-slate-500 font-medium">Keywords matched for "Backend Developer"</p>
               </div>
            </div>
            <div className="flex gap-4">
               {[{l: 'Formatting', v: 80}, {l: 'Keywords', v: 65}, {l: 'Experience Impact', v: 72}].map(s => (
                  <div key={s.l} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center w-32">
                     <p className="text-xl font-black text-slate-900">{s.v}%</p>
                     <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1 leading-tight">{s.l}</p>
                  </div>
               ))}
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-emerald-50/50 p-10 rounded-[48px] border border-emerald-100 relative group overflow-hidden">
               <div className="absolute -right-4 -top-4 p-8 text-emerald-100 group-hover:scale-110 transition-transform"><CheckCircle size={80} /></div>
               <div className="bg-emerald-500 w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-500/20"><CheckCircle size={24} /></div>
               <h3 className="text-emerald-700 text-lg font-black mb-2">Strengths</h3>
               <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-8">What you're doing well</p>
               <ul className="space-y-6">
                  {["Clear contact information and professional summary", "Relevant technical skills section well-organized", "Well-formatted education section with CGPA", "Good use of action verbs in experience descriptions"].map((t, i) => (
                    <li key={i} className="flex gap-4 text-sm font-bold text-emerald-800/70"><CheckCircle size={18} className="text-emerald-500 shrink-0" /> {t}</li>
                  ))}
               </ul>
            </div>

            <div className="bg-amber-50/50 p-10 rounded-[48px] border border-amber-100 relative group overflow-hidden">
               <div className="absolute -right-4 -top-4 p-8 text-amber-100 group-hover:scale-110 transition-transform"><TrendingUp size={80} /></div>
               <div className="bg-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-amber-500/20"><TrendingUp size={24} /></div>
               <h3 className="text-amber-700 text-lg font-black mb-2">Improvements</h3>
               <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-8">Key areas to enhance</p>
               <ul className="space-y-6">
                  {["Add quantifiable achievements (e.g., improved performance by 20%)", "Include more project details with technologies used", "Expand on leadership experiences and soft skills", "Add relevant certifications and online courses completed", "Include links to GitHub, LinkedIn, and personal portfolio"].map((t, i) => (
                    <li key={i} className="flex gap-4 text-sm font-bold text-amber-800/70"><AlertCircle size={18} className="text-amber-500 shrink-0" /> {t}</li>
                  ))}
               </ul>
            </div>

            <div className="bg-red-50/50 p-10 rounded-[48px] border border-red-100 relative group overflow-hidden">
               <div className="absolute -right-4 -top-4 p-8 text-red-100 group-hover:scale-110 transition-transform"><X size={80} /></div>
               <div className="bg-red-500 w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-red-500/20"><X size={24} /></div>
               <h3 className="text-red-700 text-lg font-black mb-2">Missing</h3>
               <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-8">Important elements</p>
               <ul className="space-y-6">
                  {["No hackathon or competition participation mentioned", "Missing awards and achievements section", "No mention of relevant coursework or research projects", "Internship experience section needs more detail"].map((t, i) => (
                    <li key={i} className="flex gap-4 text-sm font-bold text-red-800/70"><AlertCircle size={18} className="text-red-500 shrink-0" /> {t}</li>
                  ))}
               </ul>
            </div>
         </div>

         <button onClick={() => setResumeStep('upload')} className="w-full py-4 bg-slate-50 border border-slate-200 rounded-[32px] text-slate-400 font-black text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors">Audit Another Resume</button>
      </div>
    );
  };

  const renderLearningPaths = () => (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
         <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Skill Roadmaps & Interview Prep</h2>
            <p className="text-slate-500 font-medium">Step-by-step guides using GFG and W3Schools resources.</p>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
         <div className="xl:col-span-8 space-y-8">
            {roadmaps.map((rm) => (
              <div key={rm.id} className="bg-white rounded-[40px] border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all">
                 <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-2xl font-black text-slate-900">{rm.title}</h3>
                    <button 
                      onClick={() => setExpandedRoadmap(expandedRoadmap === rm.id ? null : rm.id)}
                      className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:scale-105 active:scale-95 transition-all"
                    >
                      {expandedRoadmap === rm.id ? 'Close Roadmap' : 'Start Roadmap'}
                    </button>
                 </div>

                 {expandedRoadmap === rm.id && (
                  <div className="p-10 space-y-12 animate-in slide-in-from-top-4">
                     <div className="space-y-6">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Milestones</h4>
                        <div className="relative pl-6 space-y-10">
                           <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-50"></div>
                           {rm.steps.map((step, si) => {
                             const isCompleted = (completedSteps[rm.id] || []).includes(step);
                             return (
                               <div key={si} className="relative z-10 flex items-center gap-10">
                                  <div className={`w-4 h-4 rounded-full ring-4 ring-white ${isCompleted ? 'bg-emerald-500' : si === 0 ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                                  <div 
                                    className={`flex-1 p-5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${isCompleted ? 'bg-emerald-50 border-emerald-200 shadow-md' : si === 0 ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-50 border-slate-100 opacity-60 hover:opacity-100 hover:border-slate-300'}`}
                                    onClick={() => toggleStep(rm.id, step)}
                                  >
                                     <span className={`text-sm font-bold ${isCompleted ? 'text-emerald-800 line-through opacity-70' : 'text-slate-900'}`}>{step}</span>
                                     <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'}`}>
                                       {isCompleted && <CheckCircle size={14} />}
                                     </div>
                                  </div>
                               </div>
                             );
                           })}
                        </div>
                     </div>

                     <div className="space-y-6">
                        <div className="flex items-center justify-between">
                           <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recommended Resources</h4>
                           <button className="px-5 py-2.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 pointer rounded-xl text-xs font-bold transition-colors flex items-center gap-2" onClick={() => { alert('Finding dynamic resources via AI backend... (Mock)'); }}>
                             <Search size={14} /> Find Resources
                           </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {rm.resources.map((res, idx) => (
                            <a 
                              key={idx} 
                              href={res.link} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-3xl group hover:border-indigo-600 hover:bg-white transition-all"
                            >
                               <div className="flex items-center gap-3">
                                  <div className={`p-2 rounded-xl ${res.site === 'GeeksForGeeks' ? 'bg-emerald-50 text-emerald-600' : 'bg-green-50 text-green-700'}`}>
                                    <ExternalLink size={16} />
                                  </div>
                                  <span className="text-sm font-bold text-slate-900">{res.name}</span>
                               </div>
                               <span className="text-[9px] font-black text-slate-400 uppercase">{res.site}</span>
                            </a>
                          ))}
                        </div>
                     </div>

                     <div className="space-y-6">
                        <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Previous Interview FAQs</h4>
                        <div className="space-y-4">
                           {rm.faqs.map((faq, idx) => (
                             <div key={idx} className="p-6 bg-slate-900 text-white rounded-3xl border border-white/10 relative group hover:scale-[1.01] transition-all">
                                <div className="flex items-center gap-3 mb-4">
                                   <span className="px-3 py-1 bg-white/10 text-indigo-300 rounded-lg text-[10px] font-black uppercase tracking-widest">{faq.company} ({faq.year})</span>
                                   <QuestionIcon size={16} className="text-indigo-400" />
                                </div>
                                <p className="text-lg font-bold leading-snug">{faq.question}</p>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
                 )}
              </div>
            ))}
         </div>

         <div className="xl:col-span-4 space-y-8">
            <div className="bg-slate-900 p-10 rounded-[48px] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-10 opacity-5"><TrendingUp size={120} /></div>
               <h3 className="text-xl font-black mb-10 flex items-center gap-3"><Star className="text-indigo-400" /> Essential Skills for 2024</h3>
               <div className="space-y-8">
                  {['System Design', 'Cloud Native (AWS/Azure)', 'Behavioral Mastery', 'DSA Advanced'].map((s, i) => (
                    <div key={i} className="flex items-center gap-5 group">
                       <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-400 font-black group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          {i+1}
                       </div>
                       <span className="text-sm font-bold">{s}</span>
                    </div>
                  ))}
               </div>
               <button className="w-full mt-12 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-600/30 hover:bg-indigo-700">Find Resources</button>
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F8FAFC] font-sans">
      <aside className="w-full md:w-72 border-r border-slate-200 bg-white flex flex-col z-20 sticky top-0 md:h-screen pt-12">
        <div className="px-8 py-10 flex items-center gap-3">
          <div className="bg-slate-900 p-2.5 rounded-xl text-white shadow-xl shadow-slate-900/10"><GraduationCap size={24} /></div>
          <div className="flex flex-col"><span className="font-black text-2xl tracking-tighter text-slate-900 leading-none">CareerSync</span><span className="text-[10px] font-bold text-slate-400 mt-1 uppercase">Student Portal</span></div>
        </div>
        <div className="px-6 mb-8"><div className="bg-indigo-50 p-6 rounded-[32px] border border-indigo-100 flex items-center gap-4"><img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName || 'Student'}`} className="w-12 h-12 rounded-2xl shadow-lg ring-2 ring-white" alt="Avatar" /><div><p className="text-[13px] font-black text-slate-900">{userName || "Student"}</p><p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Computer Science</p></div></div></div>
        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
            { id: 'skills', icon: <User size={20} />, label: 'Skills & Profile' },
            { id: 'opportunities', icon: <Briefcase size={20} />, label: 'Opportunities' },
            { id: 'resume', icon: <FileText size={20} />, label: 'Resume Analyzer' },
            { id: 'learning', icon: <BookOpen size={20} />, label: 'Learning Paths' },
          ].map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-[14px] font-bold transition-all ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-500 hover:bg-slate-50'}`}>{item.icon} {item.label}</button>
          ))}
        </nav>
        <div className="p-6 border-t border-slate-100 space-y-2"><button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 text-[14px] font-bold rounded-xl transition-all"><Settings size={20} /> Settings</button><button onClick={onSignOut} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 text-[14px] font-bold rounded-xl transition-all"><LogOut size={20} /> Logout</button></div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-20 border-b border-slate-200 bg-white flex items-center justify-between px-10 sticky top-10 z-50">
          <div className="relative group flex-1 max-w-xl"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="text" placeholder="Search resources, roles..." className="w-full pl-12 pr-6 py-2.5 bg-slate-50 rounded-2xl border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm font-medium" /></div>
          <div className="flex items-center gap-8"><button className="p-2.5 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-xl border border-slate-200 relative"><Bell size={20} /><span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span></button>
            <div className="flex items-center gap-4 bg-slate-50 pr-4 pl-1 py-1 rounded-2xl border border-slate-200"><div className="flex items-center gap-2 pl-3"><div className="flex flex-col text-right"><span className="text-[11px] font-black text-slate-900 leading-none">Profile: {readinessScore}%</span><span className="text-[9px] font-bold text-slate-400 mt-1 uppercase">Resume: {readinessScore}%</span></div><div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-glow-purple">{userName ? userName.substring(0,2).toUpperCase() : 'PS'}</div></div></div>
          </div>
        </header>

        <main className="p-10 max-w-[1400px] w-full mx-auto mt-10">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'skills' && renderSkillsPortfolio()}
          {activeTab === 'resume' && renderResumeAnalyzer()}
          {activeTab === 'learning' && renderLearningPaths()}
          {activeTab === 'opportunities' && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Smart Match Opportunities</h2>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {jobs.map(job => (
                    <div key={job.id} onClick={() => setSelectedJob(job)} className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm hover:shadow-2xl transition-all group hover:border-indigo-600 cursor-pointer">
                       <div className="flex justify-between items-start mb-6">
                          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black">{job.company.charAt(0)}</div>
                          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase ${job.type === 'Hackathon' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'}`}>{job.type}</span>
                       </div>
                       <h4 className="text-lg font-black text-slate-900 mb-1">{job.role}</h4>
                       <p className="text-sm font-bold text-slate-400 mb-6">{job.company}</p>
                       <div className="flex items-center gap-4 mb-8">
                          <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase"><MapPin size={14}/> {job.location}</div>
                          <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase"><CheckCircle size={14}/> {job.matchPercentage}% Match</div>
                       </div>
                       <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest group-hover:bg-indigo-600 transition-colors shadow-xl">View Details</button>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </main>
      </div>

      {/* Opportunity Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden relative animate-in slide-in-from-bottom-8">
            <div className="p-12 pb-0">
               <div className="flex justify-between items-start mb-2">
                 <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">{selectedJob.role}</h2>
                 <button onClick={() => { setSelectedJob(null); setIsApplied(false); }} className="p-2 text-slate-400 hover:text-slate-900 transition-colors bg-slate-50 rounded-xl"><X size={20}/></button>
               </div>
               <p className="text-slate-500 text-lg font-bold">{selectedJob.company}</p>
            </div>
            <div className="p-12 py-8 space-y-8 overflow-y-auto max-h-[70vh]">
               <div><h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Description</h3><p className="text-slate-600 font-medium leading-relaxed">{selectedJob.description}</p></div>
               <div className="grid grid-cols-2 gap-y-10 gap-x-4">
                  {[{l: 'Location', v: selectedJob.location}, {l: 'Duration', v: selectedJob.duration}, {l: 'Stipend', v: selectedJob.stipend}, {l: 'Deadline', v: selectedJob.deadline}].map(d => (
                    <div key={d.l}><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{d.l}</p><p className="text-lg font-bold text-slate-900">{d.v}</p></div>
                  ))}
               </div>
               <div><h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Required Skills</h3><div className="flex flex-wrap gap-2">{selectedJob.requirements?.map(skill => (<span key={skill} className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest">{skill}</span>))}</div></div>
               <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[32px] flex items-center gap-5">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm"><CheckCircle size={28} /></div>
                  <div><p className="text-xl font-black text-slate-900 leading-none">{selectedJob.matchPercentage}% Match</p><p className="text-sm font-bold text-emerald-600 mt-1">Your profile is a great fit for this opportunity</p></div>
               </div>
            </div>
            <div className="p-12 pt-0 flex gap-4">
              <button onClick={() => setIsApplied(true)} className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl text-[14px] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-indigo-700 transition-all active:scale-95">{isApplied ? "Applied Successfully" : "Apply Now"}</button>
              <button className="px-8 py-5 border border-slate-200 rounded-2xl text-[14px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
