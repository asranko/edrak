
import React from 'react';
import { 
  Brain, Heart, Activity, Globe, Lightbulb, Scale, 
  ShieldCheck, AlertTriangle, SearchCheck, GitBranch,
  Cpu, Zap, Anchor, PenTool, BookOpen, Layers, Sprout,
  AlignLeft, Box, FileText, MessageCircle
} from 'lucide-react';
import { UniversityAnalysis, DepartmentAnalysis } from '../types';

interface ViewProps {
  data: UniversityAnalysis;
  onConsult: (profId: string, context: string) => void;
}

// --- Shared Components ---

const SectorHeader = ({ title, id, icon: Icon, color, profId, onConsult, context }: { title: string, id: string, icon: any, color: string, profId: string, onConsult: (id: string, ctx: string) => void, context: string }) => (
    <div className={`border-b border-slate-200 dark:border-${color}-900/50 pb-6 mb-8 flex flex-col md:flex-row justify-between items-end gap-4`}>
        <div className="flex items-center gap-4">
            <div className={`p-3 bg-${color}-50 dark:bg-${color}-900/20 rounded-xl border border-${color}-200 dark:border-${color}-500/30`}>
                <Icon className={`w-8 h-8 text-${color}-600 dark:text-${color}-400`} />
            </div>
            <div>
                <h2 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tight">{title}</h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className={`w-2 h-2 rounded-full bg-${color}-500`}></span>
                    <span className={`text-xs font-mono text-${color}-600 dark:text-${color}-500/70 tracking-[0.2em]`}>ID: {id}</span>
                </div>
            </div>
        </div>
        
        <button 
           onClick={() => onConsult(profId, context)}
           className={`flex items-center gap-2 px-5 py-2 rounded-full bg-${color}-500/10 border border-${color}-500/30 hover:bg-${color}-500/20 text-${color}-400 text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 group`}
        >
            <MessageCircle className="w-4 h-4" />
            استشارة العميد
        </button>
    </div>
);

const DepartmentCard = ({ dept, title, color }: { dept: DepartmentAnalysis, title: string, color: string }) => {
    return (
        <div className={`bg-white dark:bg-gradient-to-br dark:from-[#0a1220] dark:via-[#050a14] dark:to-[#020408] border border-slate-200 dark:border-${color}-900/30 rounded-xl overflow-hidden shadow-lg flex flex-col h-full hover:border-${color}-300 dark:hover:border-${color}-500/30 transition-colors`}>
            {/* Header */}
            <div className={`bg-${color}-50 dark:bg-gradient-to-r dark:from-${color}-950/40 dark:to-transparent p-4 border-b border-slate-200 dark:border-${color}-900/30 flex justify-between items-center`}>
                <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-6 bg-${color}-500 rounded-full shadow-[0_0_10px_currentColor]`}></div>
                    <h3 className={`text-sm font-bold text-${color}-900 dark:text-${color}-100`}>{title}</h3>
                </div>
            </div>
            
            {/* Body */}
            <div className="p-0 flex-1 relative">
                {/* 1. Report View */}
                <div className="p-6 border-b border-slate-100 dark:border-gray-800/50 relative z-10">
                    <div className="flex items-center gap-2 mb-3 opacity-60">
                        <FileText className="w-3 h-3 text-slate-500 dark:text-gray-400" />
                        <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-gray-400">Analysis Report</span>
                    </div>
                    <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-sm font-light text-justify whitespace-pre-wrap">
                        {dept.comprehensiveReport}
                    </p>
                    
                    {/* Insights Inline */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {(dept.keyInsights || []).slice(0, 3).map((insight, i) => (
                            <span key={i} className={`text-[10px] px-2 py-1 rounded bg-${color}-50 dark:bg-${color}-900/10 text-${color}-700 dark:text-${color}-400 border border-${color}-200 dark:border-${color}-900/30`}>
                                {insight}
                            </span>
                        ))}
                    </div>
                </div>

                {/* 2. Layers View (Book 8) */}
                <div className="p-6 bg-slate-50 dark:bg-[#03060c]/50 border-b border-slate-200 dark:border-gray-800/50 relative z-10">
                     <div className="flex items-center gap-2 mb-4">
                         <Layers className={`w-4 h-4 text-${color}-500`} />
                         <span className={`text-xs font-bold uppercase text-${color}-900 dark:text-${color}-100 tracking-widest`}>Stratigraphy (Book 8)</span>
                     </div>
                     <div className="space-y-3 relative">
                         {/* Connecting Line */}
                         <div className={`absolute left-[11px] top-2 bottom-2 w-px bg-${color}-200 dark:bg-${color}-900/30`}></div>
                         
                         <LayerItem label="Surface" text={dept.layeredAnalysis.surface} color={color} />
                         <LayerItem label="Implicit" text={dept.layeredAnalysis.implicit} color={color} />
                         <LayerItem label="Deep Structure" text={dept.layeredAnalysis.deepStructure} color={color} highlight />
                         <LayerItem label="Psychological" text={dept.layeredAnalysis.psychological} color={color} />
                         <LayerItem label="Systemic" text={dept.layeredAnalysis.systemic} color={color} />
                     </div>
                </div>

                {/* 3. Anatomy View (Book 10) */}
                <div className="p-6 bg-slate-100/50 dark:bg-black/20 relative z-10">
                     <div className="flex items-center gap-2 mb-4">
                         <Sprout className={`w-4 h-4 text-${color}-500`} />
                         <span className={`text-xs font-bold uppercase text-${color}-900 dark:text-${color}-100 tracking-widest`}>Morphology (Book 10)</span>
                     </div>
                     <div className="grid grid-cols-1 gap-4">
                         <AnatomyItem label="Nucleus" text={dept.anatomy.nucleus} color={color} icon={Box} />
                         <div className="grid grid-cols-2 gap-4">
                            <AnatomyItem label="Roots" text={dept.anatomy.roots} color={color} icon={Anchor} />
                            <AnatomyItem label="Trunk" text={dept.anatomy.trunk} color={color} icon={AlignLeft} />
                         </div>
                         <AnatomyItem label="Branches & Fruits" text={`${dept.anatomy.branches} -> ${dept.anatomy.fruits}`} color={color} icon={GitBranch} />
                     </div>
                </div>

            </div>
        </div>
    );
};

// Helper Components
const LayerItem = ({ label, text, color, highlight }: { label: string, text: string, color: string, highlight?: boolean }) => (
    <div className={`relative pl-8 transition-opacity hover:opacity-100 ${highlight ? 'opacity-100' : 'opacity-70'}`}>
        <div className={`absolute left-[7px] top-2 w-2 h-2 rounded-full border border-${color}-500 bg-white dark:bg-[#050a14] z-10 ${highlight ? `bg-${color}-500` : ''}`}></div>
        <div className={`text-[9px] font-bold uppercase mb-1 tracking-wider ${highlight ? `text-${color}-700 dark:text-${color}-400` : 'text-slate-500 dark:text-gray-500'}`}>{label}</div>
        <p className={`text-xs leading-relaxed ${highlight ? 'text-slate-900 dark:text-white font-medium' : 'text-slate-600 dark:text-gray-400'}`}>{text}</p>
    </div>
);

const AnatomyItem = ({ label, text, color, icon: Icon }: { label: string, text: string, color: string, icon: any }) => (
    <div className={`p-3 rounded border border-${color}-200 dark:border-${color}-900/20 bg-${color}-50 dark:bg-${color}-900/5 hover:bg-${color}-100 dark:hover:bg-${color}-900/10 transition-colors`}>
        <div className="flex items-center gap-2 mb-2">
            <Icon className={`w-3 h-3 text-${color}-600`} />
            <span className={`text-[9px] font-bold text-${color}-700 dark:text-${color}-600 uppercase`}>{label}</span>
        </div>
        <p className="text-xs text-slate-700 dark:text-gray-300 leading-relaxed font-light">{text}</p>
    </div>
);


// --- 1. Cognitive View ---
export const CognitiveView: React.FC<ViewProps> = ({ data, onConsult }) => {
  const { cognitive } = data.colleges;
  const context = `
    [COGNITIVE REPORT CONTEXT]
    Metacognition: ${cognitive.metacognition.comprehensiveReport}
    Natural Logic: ${cognitive.naturalLogic.comprehensiveReport}
    Biases: ${cognitive.biasDetection.comprehensiveReport}
  `;
  return (
    <div className="animate-fadeIn">
      <SectorHeader 
        title="كلية العلوم المعرفية" 
        id="COG-01" 
        icon={Brain} 
        color="blue" 
        profId="logic" 
        onConsult={onConsult}
        context={context}
      />
      
      <div className="grid grid-cols-1 gap-8">
          <DepartmentCard dept={cognitive.metacognition} title="قسم الميتا-إدراك (Metacognition)" color="blue" />
          <DepartmentCard dept={cognitive.naturalLogic} title="قسم المنطق الطبيعي (Natural Logic)" color="indigo" />
          <DepartmentCard dept={cognitive.biasDetection} title="قسم كشف التحيزات (Bias Detection)" color="sky" />
          
          {/* Cognitive Map Panel */}
          <div className="bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-950/20 dark:to-transparent border border-blue-200 dark:border-blue-900/30 rounded-xl p-6">
              <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> خريطة البنى الذهنية (Mental Lattice)
              </h3>
              <div className="flex flex-wrap gap-2">
                  {(cognitive.cognitiveMap || []).map((item, i) => (
                      <span key={i} className="px-3 py-1.5 bg-white dark:bg-[#050a14] border border-blue-200 dark:border-blue-800/50 text-blue-700 dark:text-blue-200 text-xs rounded-lg shadow-sm">
                          {item}
                      </span>
                  ))}
              </div>
          </div>
      </div>
    </div>
  );
};

// --- 2. Psyche View ---
export const PsycheView: React.FC<ViewProps> = ({ data, onConsult }) => {
    const { psyche } = data.colleges;
    const context = `
    [PSYCHE REPORT CONTEXT]
    Archetype: ${psyche.psychologicalArchetype}
    Deep Motivation: ${psyche.deepMotivation.comprehensiveReport}
    Resistances: ${psyche.resistancePatterns.comprehensiveReport}
    `;
    return (
      <div className="animate-fadeIn">
        <SectorHeader 
            title="كلية العلوم النفسية" 
            id="PSY-09" 
            icon={Heart} 
            color="rose"
            profId="insight"
            onConsult={onConsult}
            context={context}
        />
        
        <div className="mb-8 p-6 bg-gradient-to-r from-rose-50 to-transparent dark:from-rose-950/30 dark:to-transparent border-l-4 border-rose-600 rounded-r-xl">
             <h3 className="text-xs font-bold text-rose-600 dark:text-rose-500 uppercase mb-2">النمط النفسي العام (Archetype)</h3>
             <p className="text-2xl font-serif text-slate-800 dark:text-white">{psyche.psychologicalArchetype}</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
            <DepartmentCard dept={psyche.deepMotivation} title="قسم الدوافع العميقة" color="rose" />
            <DepartmentCard dept={psyche.resistancePatterns} title="قسم المقاومات والدفاعات" color="red" />
            <DepartmentCard dept={psyche.affectiveStates} title="قسم الحالات الوجدانية" color="pink" />
        </div>
      </div>
    );
};

// --- 3. Systems View ---
export const SystemsView: React.FC<ViewProps> = ({ data, onConsult }) => {
    const { systems } = data.colleges;
    const context = `
    [SYSTEMS REPORT CONTEXT]
    Analysis: ${systems.systemsAnalysis.comprehensiveReport}
    Network: ${systems.networkThinking.comprehensiveReport}
    Dynamics: ${systems.changeDynamics.comprehensiveReport}
    `;
    return (
      <div className="animate-fadeIn">
        <SectorHeader 
            title="كلية الأنظمة والتعقيد" 
            id="SYS-42" 
            icon={Globe} 
            color="indigo" 
            profId="matrix"
            onConsult={onConsult}
            context={context}
        />
        
        <div className="grid grid-cols-1 gap-8 mb-8">
            <DepartmentCard dept={systems.systemsAnalysis} title="قسم تحليل الأنظمة" color="indigo" />
            <DepartmentCard dept={systems.networkThinking} title="قسم التفكير الشبكي" color="violet" />
            <DepartmentCard dept={systems.changeDynamics} title="قسم ديناميكيات التغيير" color="purple" />
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-transparent dark:from-[#050a14] dark:to-indigo-950/20 border border-indigo-200 dark:border-indigo-900/30 rounded-xl p-6">
             <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Zap className="w-4 h-4" /> حلقات التغذية الراجعة (Feedback Loops)
             </h3>
             <ul className="space-y-3">
                 {(systems.feedbackLoops || []).map((loop, i) => (
                     <li key={i} className="text-xs text-slate-700 dark:text-gray-300 p-3 bg-white dark:bg-indigo-900/10 rounded border border-indigo-100 dark:border-indigo-500/10 leading-relaxed shadow-sm dark:shadow-none">
                         {loop}
                     </li>
                 ))}
             </ul>
        </div>
      </div>
    );
};

// --- 4. Philosophy View ---
export const PhilosophyView: React.FC<ViewProps> = ({ data, onConsult }) => {
    const { philosophy } = data.colleges;
    const context = `
    [PHILOSOPHY REPORT CONTEXT]
    Stance: ${philosophy.philosophicalStance}
    Epistemology: ${philosophy.appliedEpistemology.comprehensiveReport}
    Ontology: ${philosophy.ontology.comprehensiveReport}
    `;
    return (
      <div className="animate-fadeIn">
        <SectorHeader 
            title="كلية الفلسفة والنظريات" 
            id="PHI-00" 
            icon={Scale} 
            color="emerald" 
            profId="sage"
            onConsult={onConsult}
            context={context}
        />
        
        <div className="p-8 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] bg-fixed border border-emerald-200 dark:border-emerald-900/30 rounded-xl mb-8 text-center bg-gradient-to-r from-emerald-50 via-white to-emerald-50 dark:from-emerald-950/20 dark:via-black dark:to-emerald-950/20">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-[0.3em] mb-4">الموقف الفلسفي (Stance)</div>
            <p className="text-2xl font-serif text-slate-800 dark:text-emerald-50 leading-loose">"{philosophy.philosophicalStance}"</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
            <DepartmentCard dept={philosophy.appliedEpistemology} title="الإبستمولوجيا (نظرية المعرفة)" color="emerald" />
            <DepartmentCard dept={philosophy.ontology} title="الأنطولوجيا (الوجود)" color="teal" />
            <DepartmentCard dept={philosophy.theoryBuilding} title="بناء النظريات" color="green" />
        </div>
      </div>
    );
};

// --- 5. Critique View ---
export const CritiqueView: React.FC<ViewProps> = ({ data, onConsult }) => {
    const { critique } = data.colleges;
    const context = `
    [CRITIQUE REPORT CONTEXT]
    Validity Score: ${critique.validityScore}
    Methodology: ${critique.methodologicalCritique.comprehensiveReport}
    Risk: ${critique.epistemicRisk.comprehensiveReport}
    `;
    return (
       <div className="animate-fadeIn">
        <SectorHeader 
            title="كلية النقد والتحقق" 
            id="CHK-00" 
            icon={SearchCheck} 
            color="orange" 
            profId="skeptic"
            onConsult={onConsult}
            context={context}
        />
        
        <div className="flex items-center gap-4 mb-8 bg-gradient-to-r from-orange-50 to-transparent dark:from-orange-950/20 dark:to-transparent p-4 rounded-xl border border-orange-200 dark:border-orange-900/30">
            <div className="text-4xl font-black text-orange-600 dark:text-orange-500">{critique.validityScore}/100</div>
            <div className="text-sm text-orange-800 dark:text-orange-200 uppercase tracking-widest">
                درجة الصلاحية المعرفية
                <div className="text-[10px] text-slate-500 dark:text-gray-500">مبنية على التماسك المنطقي والقابلية للاختبار</div>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
            <DepartmentCard dept={critique.methodologicalCritique} title="النقد المنهجي (Methodology)" color="orange" />
            <DepartmentCard dept={critique.empiricalVerification} title="التحقق التجريبي (Empirical)" color="amber" />
            <DepartmentCard dept={critique.epistemicRisk} title="تحليل المخاطر المعرفية (Risks)" color="red" />
        </div>
       </div>
    );
}

// --- 6. Innovation View ---
export const InnovationView: React.FC<ViewProps> = ({ data, onConsult }) => {
    const { innovation } = data.colleges;
    const context = `
    [INNOVATION REPORT CONTEXT]
    Applications: ${innovation.practicalApplications.comprehensiveReport}
    Concepts: ${innovation.conceptualInnovation.comprehensiveReport}
    `;
    return (
      <div className="animate-fadeIn">
        <SectorHeader 
            title="كلية الابتكار والتطبيق" 
            id="INV-X" 
            icon={Lightbulb} 
            color="cyan" 
            profId="nova"
            onConsult={onConsult}
            context={context}
        />
        
        <div className="grid grid-cols-1 gap-8 mb-8">
            <DepartmentCard dept={innovation.practicalApplications} title="التطبيقات العملية" color="cyan" />
            <DepartmentCard dept={innovation.conceptualInnovation} title="الاختراع المفاهيمي" color="sky" />
            <DepartmentCard dept={innovation.pedagogicalDesign} title="البيداغوجيا (تصميم التعليم)" color="teal" />
        </div>

        <div className="bg-slate-900 border border-cyan-500/30 p-8 rounded-xl relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-950 dark:from-cyan-950/30 dark:to-black">
             <div className="absolute top-0 right-0 p-2 bg-cyan-900/20 rounded-bl-xl border-b border-l border-cyan-500/30 text-[10px] text-cyan-400 font-mono">
                 TOOLS_GENERATED
             </div>
             <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                 <PenTool className="w-5 h-5 text-cyan-500" /> الأدوات المستخرجة
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {(innovation.toolsGenerated || []).map((tool, i) => (
                     <div key={i} className="flex gap-3 items-start p-3 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors">
                         <div className="w-6 h-6 rounded bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-bold shrink-0">{i+1}</div>
                         <p className="text-sm text-cyan-100">{tool}</p>
                     </div>
                 ))}
             </div>
        </div>
      </div>
    );
};

// --- 7. Ethics View ---
export const EthicsView: React.FC<ViewProps> = ({ data, onConsult }) => {
    const { ethics } = data.colleges;
    const context = `
    [ETHICS REPORT CONTEXT]
    Verdict: ${ethics.ethicalVerdict}
    Applied Ethics: ${ethics.appliedEthics.comprehensiveReport}
    Dangerous Patterns: ${ethics.dangerousPatterns.comprehensiveReport}
    `;
    return (
       <div className="animate-fadeIn">
        <SectorHeader 
            title="كلية الأخلاقيات" 
            id="ETH-99" 
            icon={ShieldCheck} 
            color="yellow" 
            profId="judge"
            onConsult={onConsult}
            context={context}
        />
        
        <div className="p-8 bg-gradient-to-r from-yellow-50 to-transparent dark:from-yellow-950/20 dark:to-transparent border border-yellow-200 dark:border-yellow-600/30 rounded-xl mb-8 text-center">
             <Scale className="w-8 h-8 text-yellow-600 dark:text-yellow-500 mx-auto mb-4" />
             <div className="text-xs font-bold text-yellow-700 dark:text-yellow-600 uppercase mb-2">الحكم الأخلاقي النهائي</div>
             <p className="text-xl text-yellow-900 dark:text-yellow-100 font-medium">"{ethics.ethicalVerdict}"</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
            <DepartmentCard dept={ethics.appliedEthics} title="الأخلاقيات التطبيقية" color="yellow" />
            <DepartmentCard dept={ethics.dangerousPatterns} title="كشف الأنماط الخطرة" color="red" />
            <DepartmentCard dept={ethics.epistemicImmunization} title="التحصين المعرفي" color="green" />
        </div>
       </div>
    );
}
