
import React from 'react';
import { GraduationCap, ShieldCheck, ArrowLeft, Command, ChevronRight } from 'lucide-react';

interface PortalSelectionProps {
  onSelect: (role: 'student' | 'placement') => void;
  onBack: () => void;
}

const PortalSelection: React.FC<PortalSelectionProps> = ({ onSelect, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-[100px] -mr-48 -mt-48 opacity-40"></div>
       <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-200 rounded-full blur-[100px] -ml-48 -mb-48 opacity-40"></div>

       <div className="w-full max-w-4xl z-10">
          <div className="text-center mb-16">
             <div className="bg-slate-900 p-3 w-fit mx-auto rounded-2xl text-white mb-6">
               <Command size={28} />
             </div>
             <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Select your workspace</h2>
             <p className="text-slate-500 font-medium text-lg">Choose which side of the ecosystem you'd like to enter today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Student Portal Card */}
             <button 
                onClick={() => onSelect('student')}
                className="group relative bg-white p-12 rounded-[48px] border border-slate-200 shadow-xl hover:shadow-2xl hover:border-indigo-600 transition-all text-left overflow-hidden"
             >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                      <ChevronRight size={24} />
                   </div>
                </div>

                <div className="bg-slate-50 w-20 h-20 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-indigo-50 transition-colors">
                   <GraduationCap size={40} className="text-slate-900 group-hover:text-indigo-600" />
                </div>
                
                <h3 className="text-3xl font-black text-slate-900 mb-4 group-hover:text-indigo-600">Student Portal</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                   Map your skills, optimize your resume, and discover high-match opportunities globally.
                </p>
             </button>

             {/* Placement Portal Card */}
             <button 
                onClick={() => onSelect('placement')}
                className="group relative bg-slate-900 p-12 rounded-[48px] border border-slate-800 shadow-xl hover:shadow-2xl hover:border-indigo-500 transition-all text-left overflow-hidden"
             >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white">
                      <ChevronRight size={24} />
                   </div>
                </div>

                <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-indigo-500/20 transition-colors">
                   <ShieldCheck size={40} className="text-white group-hover:text-indigo-400" />
                </div>
                
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-indigo-400">Placement Portal</h3>
                <p className="text-slate-400 font-medium leading-relaxed">
                   Manage corporate relationships, track student performance, and orchestrate placement cycles.
                </p>
             </button>
          </div>

          <div className="mt-16 text-center">
             <button 
                onClick={onBack}
                className="flex items-center gap-2 mx-auto text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors"
             >
                <ArrowLeft size={16} /> Sign out and return
             </button>
          </div>
       </div>
    </div>
  );
};

export default PortalSelection;
