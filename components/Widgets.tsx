
import React from 'react';
import { 
  Brain, Heart, Activity, Globe, Lightbulb, Scale, 
  ShieldCheck, FileText, Layers, GitMerge, BookOpen, Feather, PenTool, Drama
} from 'lucide-react';
import { UniversityAnalysis } from '../types';

interface WidgetProps {
  data: UniversityAnalysis;
}

// 1. Cognitive & Systems Widget (The "Mind" & "Network")
export const CognitiveSystemsWidget: React.FC<WidgetProps> = ({ data }) => {
  const { cognitive, systems } = data.colleges;
  
  return (
    <div className="glass-panel p-6 rounded-2xl border-r-4 border-blue-500 h-full flex flex-col gap-6 bg-white/60 dark:bg-transparent shadow-sm dark:shadow-none transition-colors">
      
      {/* Cognitive Section */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <Brain className="text-blue-600 dark:text-blue-500 w-5 h-5" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-blue-100">كلية العلوم المعرفية</h3>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg border border-blue-200 dark:border-blue-900/30 text-sm mb-2">
            <span className="text-blue-700 dark:text-blue-400 block text-xs font-bold mb-1">الميتا-إدراك (النماذج الذهنية)</span>
            <p className="text-slate-700 dark:text-gray-300 leading-relaxed line-clamp-4">{cognitive.metacognition.comprehensiveReport}</p>
        </div>
        <div className="flex flex-wrap gap-2">
            {(cognitive.naturalLogic.keyInsights || []).slice(0, 2).map((logic, i) => (
                <span key={i} className="text-xs bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400 px-2 py-1 rounded border border-slate-200 dark:border-gray-700">{logic}</span>
            ))}
        </div>
      </div>

      <div className="w-full h-px bg-slate-200 dark:bg-gray-800"></div>

      {/* Systems Section */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <Globe className="text-indigo-600 dark:text-indigo-500 w-5 h-5" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-indigo-100">كلية الأنظمة والتعقيد</h3>
        </div>
        <div className="space-y-2 text-sm text-slate-600 dark:text-gray-300">
             <div className="flex gap-2 items-start">
                <Activity className="w-4 h-4 text-indigo-500 mt-1 shrink-0" />
                <span className="line-clamp-3">{systems.systemsAnalysis.comprehensiveReport}</span>
             </div>
             <div className="bg-indigo-50 dark:bg-indigo-950/30 p-2 rounded text-xs border border-indigo-200 dark:border-indigo-500/20">
                <span className="text-indigo-700 dark:text-indigo-400 font-bold">نقطة الرافعة: </span>
                {(systems.systemsAnalysis.keyInsights || [])[0] || 'N/A'}
             </div>
        </div>
      </div>
    </div>
  );
};

// 2. Psyche & Ethics Widget (The "Heart" & "Conscience")
export const PsycheEthicsWidget: React.FC<WidgetProps> = ({ data }) => {
  const { psyche, ethics } = data.colleges;

  return (
    <div className="glass-panel p-6 rounded-2xl border-r-4 border-rose-500 h-full flex flex-col gap-6 bg-white/60 dark:bg-transparent shadow-sm dark:shadow-none transition-colors">
       
       {/* Psyche Section */}
       <div>
         <div className="flex items-center gap-3 mb-3">
           <Heart className="text-rose-500 w-5 h-5" />
           <h3 className="text-lg font-bold text-slate-800 dark:text-rose-100">كلية العلوم النفسية</h3>
         </div>
         
         <div className="grid grid-cols-1 gap-3">
            <div className="bg-rose-50 dark:bg-rose-950/10 p-3 rounded border-l-2 border-rose-600">
                <span className="block text-xs text-rose-600 dark:text-rose-400 mb-1">الدوافع العميقة</span>
                <p className="text-sm text-slate-700 dark:text-gray-300 line-clamp-3">{psyche.deepMotivation.comprehensiveReport}</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400">
                <ShieldCheck className="w-4 h-4 text-rose-400" />
                <span>المقاومات: {(psyche.resistancePatterns.keyInsights || []).slice(0, 3).join('، ')}</span>
            </div>
         </div>
       </div>

       <div className="w-full h-px bg-slate-200 dark:bg-gray-800"></div>

       {/* Ethics Section */}
       <div>
         <div className="flex items-center gap-3 mb-3">
           <Scale className="text-amber-500 w-5 h-5" />
           <h3 className="text-lg font-bold text-slate-800 dark:text-amber-100">كلية الأخلاقيات والمخاطر</h3>
         </div>
         <p className="text-sm text-slate-700 dark:text-gray-300 mb-3 line-clamp-3">{ethics.appliedEthics.comprehensiveReport}</p>
         
         {(ethics.dangerousPatterns.keyInsights || []).length > 0 && (
             <div className="bg-amber-50 dark:bg-amber-950/20 p-2 rounded border border-amber-200 dark:border-amber-900/50">
                <div className="text-xs text-amber-600 dark:text-amber-500 font-bold mb-1 flex items-center gap-1">
                    <Activity className="w-3 h-3" /> مخاطر محتملة
                </div>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-gray-400">
                    {(ethics.dangerousPatterns.keyInsights || []).slice(0, 3).map((risk, i) => <li key={i}>{risk}</li>)}
                </ul>
             </div>
         )}
       </div>
    </div>
  );
};

// 3. Philosophy & Innovation Widget (The "Concept" & "Future")
export const PhilosophyInnovationWidget: React.FC<WidgetProps> = ({ data }) => {
    const { philosophy, innovation } = data.colleges;
    
    return (
        <div className="glass-panel p-6 rounded-2xl border-r-4 border-emerald-500 h-full flex flex-col gap-6 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] bg-white/60 dark:bg-transparent shadow-sm dark:shadow-none transition-colors">
            
            {/* Philosophy Section */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <BookOpen className="text-emerald-600 dark:text-emerald-500 w-5 h-5" />
                    <h3 className="text-lg font-bold text-slate-800 dark:text-emerald-100">كلية الفلسفة والنظريات</h3>
                </div>
                <div className="mb-2">
                    <span className="text-emerald-700 dark:text-emerald-600 text-xs font-bold uppercase">الإبستمولوجيا (نظرية المعرفة)</span>
                    <p className="text-sm text-slate-700 dark:text-gray-300 line-clamp-3">{philosophy.appliedEpistemology.comprehensiveReport}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {(philosophy.appliedEpistemology.keyInsights || []).slice(0, 3).map((c, i) => (
                        <span key={i} className="text-[10px] bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 px-2 py-1 rounded">{c}</span>
                    ))}
                </div>
            </div>

            <div className="w-full h-px bg-slate-200 dark:bg-gray-800"></div>

            {/* Innovation Section */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <Lightbulb className="text-cyan-600 dark:text-cyan-400 w-5 h-5" />
                    <h3 className="text-lg font-bold text-slate-800 dark:text-cyan-100">كلية الابتكار والتطبيق</h3>
                </div>
                
                <div className="space-y-3">
                    <div className="border border-cyan-200 dark:border-cyan-800/30 bg-cyan-50 dark:bg-cyan-950/20 p-3 rounded relative group hover:border-cyan-400 dark:hover:border-cyan-500/50 transition-colors">
                         <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-500 rounded-bl-lg"></div>
                         <h4 className="text-xs font-bold text-cyan-700 dark:text-cyan-400 mb-1">أداة مفاهيمية مبتكرة</h4>
                         <p className="text-sm text-slate-800 dark:text-white">{(innovation.toolsGenerated || [])[0] || "قيد التوليد..."}</p>
                    </div>

                    <div className="flex flex-col gap-1">
                        <span className="text-xs text-slate-400 dark:text-gray-500 font-mono">INSIGHTS_LOADING...</span>
                        {(innovation.conceptualInnovation.keyInsights || []).slice(0, 2).map((s, i) => (
                            <div key={i} className="text-xs text-slate-600 dark:text-gray-400 pl-2 border-r border-gray-300 dark:border-gray-700">{s}</div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// 4. Executive Summary Widget (The "Meta-Orchestrator")
export const ExecutiveSummaryWidget: React.FC<WidgetProps> = ({ data }) => {
    const { coreNucleus, keyFindings, strategicVerdict } = data.executiveSummary;
    const safeKeyFindings = Array.isArray(keyFindings) ? keyFindings : [];
    const guidingPrinciples = safeKeyFindings.slice(0, 5);

    return (
        <div className="glass-panel p-8 rounded-2xl border-t-4 border-emerald-500 w-full relative overflow-hidden bg-white/80 dark:bg-transparent shadow-md dark:shadow-none transition-colors">
             {/* Background Decoration */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 via-lime-500 to-teal-500"></div>
             
             <div className="flex flex-col md:flex-row gap-8">
                 <div className="flex-1">
                     <div className="flex items-center gap-3 mb-4">
                        <Layers className="text-emerald-600 dark:text-emerald-400 w-6 h-6" />
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">الملخص التنفيذي للأوركسترا</h3>
                     </div>
                     
                     <div className="mb-6">
                        <h4 className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">النواة المركزية</h4>
                        <p className="text-lg text-slate-700 dark:text-gray-200 leading-relaxed font-light">{coreNucleus}</p>
                     </div>

                     <div>
                        <h4 className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">الحكم الاستراتيجي</h4>
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-500/30 p-4 rounded-lg text-sm text-emerald-900 dark:text-emerald-100">
                            {strategicVerdict}
                        </div>
                     </div>
                 </div>

                 <div className="flex-1 border-r border-slate-200 dark:border-gray-800 pr-0 md:pr-8">
                      <div className="mb-6">
                         <h4 className="text-lime-600 dark:text-lime-400 text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                            <GitMerge className="w-4 h-4" /> الاكتشافات الرئيسية
                         </h4>
                         <ul className="space-y-2">
                             {safeKeyFindings.map((finding, i) => (
                                 <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-gray-300">
                                     <span className="text-lime-600 dark:text-lime-500 font-bold">0{i+1}.</span>
                                     {finding}
                                 </li>
                             ))}
                         </ul>
                      </div>

                      <div>
                         <h4 className="text-teal-600 dark:text-teal-400 text-xs font-bold uppercase tracking-widest mb-3">المبادئ المستخرجة</h4>
                         <div className="flex flex-wrap gap-2">
                             {guidingPrinciples.map((p, i) => (
                                 <span key={i} className="text-xs border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-500 px-3 py-1 rounded-full">{p}</span>
                             ))}
                         </div>
                      </div>
                 </div>
             </div>
        </div>
    );
};

// 5. Literary Salon Widget (The "Aesthetic Lens")
export const LiterarySalonWidget: React.FC<WidgetProps> = ({ data }) => {
  const literature = data.colleges.philosophy.literature;

  if (!literature || literature.styleAnalysis === "N/A") return null;

  return (
    <div className="glass-panel p-6 rounded-2xl border-r-4 border-pink-500 h-full flex flex-col gap-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-white/60 dark:bg-transparent shadow-sm dark:shadow-none transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <Feather className="text-pink-500 w-5 h-5" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-pink-100">الصالون الأدبي</h3>
      </div>

      <div className="space-y-4">
        <div className="bg-pink-50 dark:bg-pink-950/20 p-4 rounded-xl border border-pink-200 dark:border-pink-500/20">
            <h4 className="text-pink-600 dark:text-pink-400 text-xs font-bold uppercase mb-2 flex items-center gap-2">
                <PenTool className="w-3 h-3" /> تحليل الأسلوب
            </h4>
            <p className="text-sm text-slate-700 dark:text-gray-300 leading-relaxed text-justify">
                {literature.styleAnalysis}
            </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-xl border border-purple-200 dark:border-purple-500/20">
            <h4 className="text-purple-600 dark:text-purple-400 text-xs font-bold uppercase mb-2 flex items-center gap-2">
                <Drama className="w-3 h-3" /> السيناريو الدرامي
            </h4>
            <p className="text-sm text-slate-700 dark:text-gray-300 leading-relaxed text-justify italic font-serif">
                "{literature.dramaticScenario}"
            </p>
        </div>
      </div>
    </div>
  );
};
