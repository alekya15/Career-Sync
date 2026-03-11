
import React, { useState } from 'react';
import { 
  BarChart3, Users, Briefcase, Calendar, 
  Search, Bell, Command, ArrowRight,
  TrendingUp, Download, Filter, FileText, LogOut, X,
  AlertTriangle, CheckCircle, ShieldAlert, Sparkles,
  Zap, AlertCircle, Mail, Phone, ExternalLink, MoreVertical,
  Plus
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend } from 'recharts';

interface PlacementDashboardProps {
  onSignOut: () => void;
  onClose: () => void;
}

type TabType = 'analytics' | 'registry' | 'crm';

const PlacementDashboard: React.FC<PlacementDashboardProps> = ({ onSignOut, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('analytics');
  const [searchTerm, setSearchTerm] = useState('');

  const analyticsData = [
    { dept: 'CS', readiness: 78, demand: 95, supply: 80 },
    { dept: 'IT', readiness: 82, demand: 88, supply: 75 },
    { dept: 'ECE', readiness: 64, demand: 75, supply: 40 },
    { dept: 'ME', readiness: 45, demand: 60, supply: 30 },
    { dept: 'EE', readiness: 58, demand: 65, supply: 45 },
  ];

  const students = [
    { id: '1', name: "Priya Sharma", dept: "CS", score: 98, skills: ["React", "Python", "SQL"], status: "Ready", email: "priya@university.edu" },
    { id: '2', name: "Rahul Singh", dept: "ECE", score: 32, skills: ["C++", "Java"], status: "At Risk", email: "rahul@university.edu" },
    { id: '3', name: "Anita Kumar", dept: "ME", score: 28, skills: ["AutoCAD", "MATLAB"], status: "At Risk", email: "anita@university.edu" },
    { id: '4', name: "Amit Patel", dept: "IT", score: 95, skills: ["Node.js", "Express", "JS"], status: "Ready", email: "amit@university.edu" },
    { id: '5', name: "Vikram Das", dept: "CS", score: 40, skills: ["Java", "SQL"], status: "In Progress", email: "vikram@university.edu" }
  ];

  const companies = [
    { id: '1', name: "Google", roles: 12, status: "Active", contact: "Hiring Team", lastMeeting: "2 days ago", industry: "Tech" },
    { id: '2', name: "Meta", roles: 8, status: "Pending", contact: "John Doe", lastMeeting: "1 week ago", industry: "Social Media" },
    { id: '3', name: "Microsoft", roles: 15, status: "Active", contact: "Jane Smith", lastMeeting: "Today", industry: "Tech" },
    { id: '4', name: "Amazon", roles: 20, status: "Reviewing", contact: "Recruitment Dept", lastMeeting: "3 days ago", industry: "Cloud/Retail" }
  ];

  const renderAnalytics = () => (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm hover:border-indigo-600 transition-all">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Enrollment</p>
           <h3 className="text-3xl font-black text-slate-900">1,240</h3>
           <span className="text-emerald-500 text-[10px] font-black uppercase mt-4 block">+12% Growth</span>
        </div>
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm border-l-4 border-l-emerald-500">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Global Readiness</p>
           <h3 className="text-3xl font-black text-slate-900">74.2%</h3>
           <span className="text-emerald-500 text-[10px] font-black uppercase mt-4 block">Optimal Trend</span>
        </div>
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm border-l-4 border-l-red-500">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">At-Risk Students</p>
           <h3 className="text-3xl font-black text-red-500">42</h3>
           <span className="text-red-400 text-[10px] font-black uppercase mt-4 block">Action Required</span>
        </div>
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm border-l-4 border-l-indigo-500">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Roles</p>
           <h3 className="text-3xl font-black text-indigo-600">156</h3>
           <span className="text-indigo-400 text-[10px] font-black uppercase mt-4 block">Across 42 Firms</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-10">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Dept Skill Gap Heatmap</h3>
           </div>
           <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 900 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 900 }} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '24px', border: 'none', shadow: 'none' }} />
                <Bar dataKey="readiness" name="Readiness" radius={[10, 10, 0, 0]} barSize={35} fill="#4f46e5" />
                <Bar dataKey="demand" name="Demand" radius={[10, 10, 0, 0]} barSize={35} fill="#0f172a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900 p-10 rounded-[48px] text-white shadow-2xl flex flex-col justify-between overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
           <div className="relative z-10">
              <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-red-500/20 text-red-400 rounded-2xl"><AlertTriangle size={24} /></div>
                <h3 className="text-xl font-black">Intervention Queue</h3>
              </div>
              <div className="space-y-6">
                 {students.filter(s => s.status === 'At Risk').map((s) => (
                    <div key={s.id} className="p-5 bg-white/5 border border-white/10 rounded-3xl group">
                       <div className="flex justify-between items-center mb-1">
                          <span className="font-black text-sm">{s.name}</span>
                          <span className="text-xs font-black text-red-400">{s.score}%</span>
                       </div>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.dept} &bull; Needs Skill Bridge</p>
                    </div>
                 ))}
              </div>
           </div>
           <button className="relative z-10 w-full mt-10 py-4 bg-white text-slate-900 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-xl">Start Intervention</button>
        </div>
      </div>
    </div>
  );

  const renderRegistry = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
           <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Student Registry</h3>
              <p className="text-sm font-medium text-slate-500">Detailed view of all student readiness scores and skill maps.</p>
           </div>
           <div className="flex gap-4">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:border-indigo-600 transition-all w-64"
                />
              </div>
              <button className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-400 hover:text-indigo-600 transition-colors">
                <Filter size={20} />
              </button>
           </div>
        </div>

        <div className="overflow-x-auto">
           <table className="w-full text-left">
              <thead>
                 <tr className="border-b border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Name</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Skills</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Score</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4"></th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                 {students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((student) => (
                    <tr key={student.id} className="group hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-6">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black text-xs uppercase">
                                {student.name.split(' ').map(n=>n[0]).join('')}
                             </div>
                             <div>
                                <p className="text-sm font-black text-slate-900 leading-none mb-1">{student.name}</p>
                                <p className="text-[11px] font-medium text-slate-400">{student.email}</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-6 text-sm font-bold text-slate-600">{student.dept}</td>
                       <td className="px-6 py-6">
                          <div className="flex gap-2">
                             {student.skills.slice(0, 2).map((sk, idx) => (
                                <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest">{sk}</span>
                             ))}
                             {student.skills.length > 2 && <span className="text-[9px] font-black text-indigo-600">+{student.skills.length-2}</span>}
                          </div>
                       </td>
                       <td className="px-6 py-6">
                          <div className="flex flex-col items-center">
                             <span className={`text-lg font-black ${student.score > 80 ? 'text-indigo-600' : student.score < 40 ? 'text-red-500' : 'text-amber-500'}`}>{student.score}%</span>
                             <div className="w-12 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                                <div className={`h-full ${student.score > 80 ? 'bg-indigo-600' : student.score < 40 ? 'bg-red-500' : 'bg-amber-500'}`} style={{ width: `${student.score}%` }}></div>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-6">
                          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${student.status === 'Ready' ? 'bg-emerald-50 text-emerald-600' : student.status === 'At Risk' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>
                             {student.status}
                          </span>
                       </td>
                       <td className="px-6 py-6 text-right">
                          <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                             <MoreVertical size={20} />
                          </button>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );

  const renderCRM = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                   <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">Company Partners</h3>
                      <p className="text-sm font-medium text-slate-500">Management of corporate relationships and active hiring cycles.</p>
                   </div>
                   <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:scale-105 transition-all">
                      <Plus size={16} /> Add Partner
                   </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {companies.map((company) => (
                      <div key={company.id} className="p-8 border border-slate-100 rounded-[40px] hover:border-indigo-600 hover:shadow-xl transition-all group bg-slate-50/30">
                         <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-xl font-black">
                               {company.name[0]}
                            </div>
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase ${company.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                               {company.status}
                            </span>
                         </div>
                         <h4 className="text-xl font-black text-slate-900 mb-1">{company.name}</h4>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{company.industry}</p>
                         
                         <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-4 bg-white rounded-2xl border border-slate-100">
                               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Roles</p>
                               <p className="text-xl font-black text-slate-900">{company.roles}</p>
                            </div>
                            <div className="p-4 bg-white rounded-2xl border border-slate-100">
                               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Last Meeting</p>
                               <p className="text-sm font-bold text-slate-900">{company.lastMeeting}</p>
                            </div>
                         </div>

                         <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                            <div className="flex items-center gap-3">
                               <div className="p-2 bg-slate-100 rounded-lg text-slate-500"><Mail size={14}/></div>
                               <div className="p-2 bg-slate-100 rounded-lg text-slate-500"><Phone size={14}/></div>
                            </div>
                            <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest group-hover:translate-x-1 transition-transform flex items-center gap-2">
                               Manage CRM <ArrowRight size={14} />
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
             <div className="bg-indigo-600 p-10 rounded-[48px] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10"><Calendar size={120} /></div>
                <h3 className="text-xl font-black mb-10 flex items-center gap-3">Upcoming Drives</h3>
                <div className="space-y-8">
                   {[
                      { company: 'Google SDE-1', date: 'Oct 14, 2024', type: 'Virtual' },
                      { company: 'Meta Product', date: 'Oct 20, 2024', type: 'On-Campus' },
                      { company: 'Amazon Fullstack', date: 'Nov 02, 2024', type: 'Hybrid' }
                   ].map((drive, idx) => (
                      <div key={idx} className="flex items-center gap-5 border-l-2 border-white/20 pl-6 py-2">
                         <div>
                            <p className="text-sm font-black mb-1">{drive.company}</p>
                            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">{drive.date} &bull; {drive.type}</p>
                         </div>
                      </div>
                   ))}
                </div>
                <button className="w-full mt-10 py-4 bg-white text-indigo-600 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-xl shadow-indigo-600/20">Schedule Drive</button>
             </div>

             <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm text-center">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-6"><TrendingUp size={32} /></div>
                <h4 className="text-lg font-black text-slate-900 mb-2">Hiring Forecast</h4>
                <p className="text-[11px] font-medium text-slate-500 leading-relaxed mb-8">Predicted 15% increase in Product Management roles across partner network in Q4.</p>
                <div className="h-1.5 w-full bg-slate-50 rounded-full mb-2 overflow-hidden">
                   <div className="h-full bg-indigo-600 w-3/4 rounded-full"></div>
                </div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Market Saturation: 75%</p>
             </div>
          </div>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-72 border-r border-slate-200 bg-white flex flex-col fixed h-screen z-20">
        <div className="p-10 flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-xl shadow-indigo-600/20"><ShieldAlert size={20} /></div>
          <span className="font-black text-xl tracking-tighter text-slate-900">PlacementPro</span>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-all ${activeTab === 'analytics' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <BarChart3 size={18} /> Global Analytics
          </button>
          <button 
            onClick={() => setActiveTab('registry')}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-all ${activeTab === 'registry' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Users size={18} /> Student Registry
          </button>
          <button 
            onClick={() => setActiveTab('crm')}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-all ${activeTab === 'crm' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Briefcase size={18} /> Company CRM
          </button>
        </nav>
        <div className="p-6 border-t border-slate-100 flex flex-col gap-2">
           <button onClick={onSignOut} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 text-[13px] font-black rounded-xl transition-all"><LogOut size={16} /> Sign Out</button>
        </div>
      </aside>

      <main className="flex-1 ml-72 flex flex-col min-h-screen pb-20">
        <header className="h-20 border-b border-slate-200 bg-white flex items-center justify-between px-10 sticky top-0 z-10">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            {activeTab === 'analytics' && 'Placement Intelligence'}
            {activeTab === 'registry' && 'Talent Database'}
            {activeTab === 'crm' && 'Corporate Relations'}
          </h2>
          <div className="flex gap-4">
             <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all">
                <Bell size={14} />
             </button>
             <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:scale-105 transition-all">
                <Download size={14} /> Export Report
             </button>
          </div>
        </header>

        <div className="p-10">
          {activeTab === 'analytics' && renderAnalytics()}
          {activeTab === 'registry' && renderRegistry()}
          {activeTab === 'crm' && renderCRM()}
        </div>
      </main>
    </div>
  );
};

export default PlacementDashboard;
