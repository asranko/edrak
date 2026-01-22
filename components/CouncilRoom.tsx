
import React, { useState, useEffect, useRef } from 'react';
import { CouncilSession, UniversityAnalysis, CouncilMember } from '../types';
import { generateDebate } from '../geminiService';
import { 
  Users, Mic, Play, Pause, AlertTriangle, RefreshCw, Sparkles, Quote, Zap
} from 'lucide-react';
import { Brain, Heart, Globe, Scale, Shield, Lightbulb } from 'lucide-react';

interface CouncilProps {
  text: string;
  analysis: UniversityAnalysis;
}

const MEMBERS: CouncilMember[] = [
  { id: 'cognitive', name: 'د. منطق', role: 'عميد العلوم المعرفية', avatar: 'Brain' },
  { id: 'psyche', name: 'د. بصيرة', role: 'عميدة النفس', avatar: 'Heart' },
  { id: 'systems', name: 'المهندس نظام', role: 'عميد الأنظمة', avatar: 'Globe' },
  { id: 'philosophy', name: 'الحكيم', role: 'عميد الفلسفة', avatar: 'Scale' },
  { id: 'ethics', name: 'القاضي ضمير', role: 'عميد الأخلاق', avatar: 'Shield' },
  { id: 'innovation', name: 'نوفا', role: 'عميدة الابتكار', avatar: 'Lightbulb' },
];

const MemberSpotlight = ({ id, active, tone }: { id: string, active: boolean, tone?: string }) => {
  const commonClasses = `relative w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-all duration-700 border`;
  const iconSize = "w-8 h-8 md:w-10 md:h-10";
  
  const getStyle = (id: string) => {
      switch(id) {
          case 'cognitive': return { bg: 'bg-blue-950', border: 'border-blue-500', text: 'text-blue-400', shadow: 'shadow-blue-500/50', icon: Brain };
          case 'psyche': return { bg: 'bg-rose-950', border: 'border-rose-500', text: 'text-rose-400', shadow: 'shadow-rose-500/50', icon: Heart };
          case 'systems': return { bg: 'bg-indigo-950', border: 'border-indigo-500', text: 'text-indigo-400', shadow: 'shadow-indigo-500/50', icon: Globe };
          case 'philosophy': return { bg: 'bg-emerald-950', border: 'border-emerald-500', text: 'text-emerald-400', shadow: 'shadow-emerald-500/50', icon: Scale };
          case 'ethics': return { bg: 'bg-yellow-950', border: 'border-yellow-500', text: 'text-yellow-400', shadow: 'shadow-yellow-500/50', icon: Shield };
          case 'innovation': return { bg: 'bg-cyan-950', border: 'border-cyan-500', text: 'text-cyan-400', shadow: 'shadow-cyan-500/50', icon: Lightbulb };
          default: return { bg: 'bg-gray-900', border: 'border-gray-700', text: 'text-gray-400', shadow: 'shadow-gray-500/50', icon: Users };
      }
  };

  const style = getStyle(id);
  const Icon = style.icon;

  return (
    <div className={`flex flex-col items-center gap-3 transition-all duration-500 ${active ? 'scale-110 -translate-y-2 z-10' : 'scale-90 opacity-40 grayscale'}`}>
        <div className={`${commonClasses} ${style.bg} ${style.border} ${style.text} ${active ? `shadow-[0_0_30px_currentColor] border-2` : 'border-dashed'}`}>
            <Icon className={iconSize} />
            {active && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>}
        </div>
        
        {/* Tone Badge */}
        {active && tone && (
             <div className="absolute -bottom-8 bg-white text-black text-[9px] font-black uppercase px-2 py-1 rounded shadow-lg animate-bounce">
                 {tone}
             </div>
        )}
    </div>
  );
};

export const CouncilRoom: React.FC<CouncilProps> = ({ text, analysis }) => {
  const [session, setSession] = useState<CouncilSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTurnIndex, setCurrentTurnIndex] = useState(-1);
  const [autoPlay, setAutoPlay] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const startDebate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateDebate(text, analysis);
      setSession(result);
      setCurrentTurnIndex(0);
      setAutoPlay(true);
    } catch (e: any) {
      console.error(e);
      setError("حدث خطأ في توليد جلسة النقاش. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval: any;
    if (autoPlay && session && currentTurnIndex < session.turns.length) {
      interval = setTimeout(() => {
        setCurrentTurnIndex(prev => prev + 1);
        if (scrollRef.current) {
          scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
        }
      }, 4000); // UI pacing (reading time), not fake loading
    } else if (currentTurnIndex >= session?.turns.length!) {
        setAutoPlay(false);
    }
    return () => clearTimeout(interval);
  }, [autoPlay, currentTurnIndex, session]);

  // --- RENDER STATES ---

  if (error) {
      return (
        <div className="h-[600px] flex flex-col items-center justify-center bg-[#050b16] rounded-3xl border border-red-900/30 text-center p-8">
            <AlertTriangle className="w-16 h-16 text-red-600 mb-6 animate-pulse" />
            <h3 className="text-2xl font-black text-red-500 mb-2">خطأ في النظام</h3>
            <p className="text-gray-400 mb-8 max-w-md font-mono text-sm">{error}</p>
            <button onClick={startDebate} className="px-8 py-3 bg-red-600/20 hover:bg-red-600/40 text-red-500 border border-red-600 rounded-lg flex items-center gap-2 transition-all">
               <RefreshCw className="w-4 h-4" /> إعادة المحاولة
            </button>
        </div>
      );
  }

  if (!session && !loading) {
    return (
      <div className="h-[600px] flex flex-col items-center justify-center bg-[#050b16] rounded-3xl border border-gray-800 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b16] via-transparent to-transparent"></div>
        
        <div className="relative z-10 text-center space-y-8 max-w-2xl px-4">
            <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-4 animate-float">
                <Users className="w-12 h-12 text-gray-300" />
            </div>
            
            <div>
               <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">مجلس الحكماء</h3>
               <p className="text-gray-400 text-lg leading-relaxed font-light">
                 سيقوم النظام بمحاكاة صراع فكري بين 6 نماذج فلسفية لتفكيك النص وكشف تناقضاته.
               </p>
            </div>

            <button onClick={startDebate} className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-lg rounded-full hover:bg-indigo-700 hover:scale-105 shadow-lg">
                <span className="mr-2">بدء الجلسة</span>
                <Mic className="w-5 h-5" />
            </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
        <div className="h-[600px] bg-[#050b16] rounded-3xl border border-gray-800 flex flex-col items-center justify-center relative overflow-hidden">
             <div className="text-center z-10 space-y-4">
                 <div className="flex gap-2 justify-center mb-4">
                     <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce"></div>
                     <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
                     <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
                 </div>
                 <div className="text-indigo-400 font-bold text-lg animate-pulse">
                     جاري توليد سيناريو النقاش...
                 </div>
             </div>
        </div>
    );
  }

  // --- ACTIVE DEBATE VIEW ---
  
  return (
    <div className="h-[600px] flex flex-col bg-[#020408] rounded-3xl border border-gray-800 overflow-hidden shadow-2xl relative">
       
       {/* Background Ambience */}
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#020408] to-[#020408] pointer-events-none"></div>

       {/* Top Bar: Topic & Controls */}
       <div className="relative z-20 h-20 border-b border-white/5 bg-white/5 backdrop-blur-md flex items-center justify-between px-6 md:px-8">
           <div className="flex flex-col">
               <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                   <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div> جلسة مباشرة
               </span>
               <h2 className="text-sm md:text-lg font-bold text-white truncate max-w-md md:max-w-2xl">{session?.topic}</h2>
           </div>
           
           <button onClick={() => setAutoPlay(!autoPlay)} className={`p-3 rounded-full border transition-all ${autoPlay ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-green-500/10 border-green-500 text-green-500'}`}>
               {autoPlay ? <Pause className="w-5 h-5"/> : <Play className="w-5 h-5"/>}
           </button>
       </div>

       {/* The Stage: Members */}
       <div className="relative z-10 py-8 px-4 flex items-end justify-center gap-2 md:gap-6 h-48 border-b border-white/5 bg-gradient-to-b from-transparent to-black/40">
           {MEMBERS.map(m => {
               const isActive = session?.turns[currentTurnIndex]?.speakerId === m.id;
               const tone = isActive ? session?.turns[currentTurnIndex]?.tone : undefined;
               return <MemberSpotlight key={m.id} id={m.id} active={isActive} tone={tone} />;
           })}
       </div>

       {/* The Script: Dialogue Stream */}
       <div 
         ref={scrollRef}
         className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scroll-smooth relative z-10"
       >
           {/* Opening Statement */}
           <div className="text-center max-w-2xl mx-auto mb-12 opacity-70">
               <Quote className="w-8 h-8 text-gray-600 mx-auto mb-4" />
               <p className="text-gray-400 font-serif italic leading-relaxed">
                   "{session?.openingStatement}"
               </p>
           </div>

           {/* Turns */}
           {session?.turns.slice(0, currentTurnIndex + 1).map((turn, idx) => {
               const member = MEMBERS.find(m => m.id === turn.speakerId);
               const isLast = idx === currentTurnIndex;
               
               return (
                   <div key={idx} className={`flex flex-col gap-2 max-w-3xl mx-auto transition-all duration-500 ${isLast ? 'opacity-100 translate-y-0' : 'opacity-60 blur-[0.5px]'}`}>
                       
                       <div className={`flex items-center gap-3 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                           <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{member?.name}</div>
                           <div className="h-px flex-1 bg-white/10"></div>
                       </div>

                       <div className={`
                          relative p-6 md:p-8 rounded-3xl text-sm md:text-base leading-loose font-medium
                          ${isLast 
                            ? 'bg-gradient-to-br from-white/10 to-white/5 text-white shadow-2xl border border-white/10' 
                            : 'bg-transparent text-gray-500 border border-transparent'}
                       `}>
                           {isLast && <Sparkles className="absolute -top-3 -right-3 w-6 h-6 text-yellow-400 animate-spin-slow" />}
                           <p>"{turn.dialogue}"</p>
                       </div>
                   </div>
               );
           })}
           
           {/* Conclusion */}
           {currentTurnIndex >= session?.turns.length! && (
               <div className="mt-16 py-12 border-t border-white/10 relative overflow-hidden rounded-3xl bg-indigo-950/20 text-center animate-fade-in-up">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                   <h3 className="text-indigo-400 font-black uppercase tracking-[0.3em] mb-6 flex justify-center items-center gap-3">
                       <Zap className="w-6 h-6" /> الحكم النهائي
                   </h3>
                   <p className="text-lg md:text-2xl text-white font-serif italic max-w-3xl mx-auto leading-loose px-6">
                       "{session?.conclusion}"
                   </p>
               </div>
           )}

           <div className="h-20"></div> {/* Spacer */}
       </div>
    </div>
  );
};
