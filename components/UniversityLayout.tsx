
import React, { useState, useEffect } from 'react';
import { UniversityAnalysis } from '../types';
import { 
  CognitiveView, PsycheView, SystemsView, PhilosophyView, CritiqueView, InnovationView, EthicsView
} from './FacultyViews';
import { ExecutiveSummaryWidget, LiterarySalonWidget } from './Widgets';
import { CouncilRoom } from './CouncilRoom'; 
import { NeuralLattice } from './NeuralLattice';
import { ConscienceMonitor } from './ConscienceMonitor';
import { TimeMachine } from './TimeMachine'; 
import { GroundingWidget } from './GroundingWidget';
import { ProfessorsChat } from './ProfessorsChat';
import { 
  Layers, Brain, Heart, Globe, Scale, Lightbulb, SearchCheck, ShieldCheck, Scroll, 
  Users, LayoutDashboard, Database, Radio, Cpu, Share2, Zap, Clock, ChevronDown, Menu, ArrowRight
} from 'lucide-react';

interface LayoutProps {
  data: UniversityAnalysis;
  onShowReport: () => void;
  inputText: string;
}

export const UniversityLayout: React.FC<LayoutProps> = ({ data, onShowReport, inputText }) => {
  const [activeView, setActiveView] = useState<string>('summary');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // --- Consultation Overlay State ---
  const [consultation, setConsultation] = useState<{ active: boolean, profId: string, context: string }>({
      active: false,
      profId: 'hir',
      context: ''
  });

  const handleConsult = (profId: string, context: string) => {
      setConsultation({ active: true, profId, context });
  };

  // Scroll to top on view change
  useEffect(() => {
      const el = document.getElementById('view-stage');
      if (el) el.scrollTop = 0;
  }, [activeView]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-fadeIn relative h-full min-h-[800px]">
      
      {/* 🔮 HOLOGRAPHIC CONSULTATION OVERLAY */}
      {consultation.active && (
          <div className="fixed inset-y-0 right-0 w-full lg:w-[600px] z-[100] shadow-2xl animate-slideInRight bg-black/50 backdrop-blur-sm flex justify-end">
              <div className="w-full h-full bg-[#0b1120] border-l border-white/10 shadow-2xl flex flex-col">
                  <ProfessorsChat 
                      mode="overlay" 
                      initialProfId={consultation.profId} 
                      contextPayload={consultation.context}
                      onClose={() => setConsultation({ ...consultation, active: false })}
                  />
              </div>
          </div>
      )}

      {/* LEFT SIDEBAR - NAVIGATION & ORBITAL MAP */}
      <div className={`
          lg:w-80 flex flex-col gap-6 order-2 lg:order-1 transition-all duration-300
          ${sidebarOpen ? 'fixed inset-0 z-50 bg-black/90 p-6' : ''}
          lg:relative lg:bg-transparent lg:p-0
      `}>
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end mb-4">
              {sidebarOpen && <button onClick={() => setSidebarOpen(false)} className="text-white"><ArrowRight /></button>}
          </div>

          <div className="bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl ring-1 ring-white/5">
              <div className="p-4 bg-slate-50 dark:bg-white/5 border-b dark:border-white/5 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">خريطة المدارات المعرفية</span>
                  <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
              </div>
              <div className="p-2 relative group">
                  <NeuralLattice 
                    activeSector={activeView} 
                    onSelectSector={(id) => { setActiveView(id); setSidebarOpen(false); }} 
                    score={data.scoreCard} 
                  />
                  {/* Subtle Grid Overlay */}
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
              </div>
          </div>

          <div className="bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-xl space-y-4">
              <button onClick={() => setActiveView('council')} className={`w-full p-4 rounded-2xl border transition-all text-right group relative overflow-hidden ${activeView === 'council' ? 'border-purple-500 bg-purple-500/5' : 'border-slate-200 dark:border-white/5 hover:border-purple-500/50'}`}>
                  <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-red-500 animate-pulse flex items-center gap-1">
                          <Users className="w-3 h-3" /> LIVE_DEBATE
                      </span>
                  </div>
                  <h4 className="text-sm font-bold dark:text-white">قاعة مجلس الحكماء</h4>
                  <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-500/10 to-transparent"></div>
              </button>
              
              <button onClick={() => setActiveView('timemachine')} className={`w-full p-4 rounded-2xl border transition-all text-right group relative overflow-hidden ${activeView === 'timemachine' ? 'border-cyan-500 bg-cyan-500/5' : 'border-slate-200 dark:border-white/5 hover:border-cyan-500/50'}`}>
                  <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-cyan-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> CHRONO_FIELD
                      </span>
                  </div>
                  <h4 className="text-sm font-bold dark:text-white">آلة الزمن (2025-2050)</h4>
                  <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-500/10 to-transparent"></div>
              </button>

              <GroundingWidget chunks={data.groundingChunks} />
          </div>
          
          <div className="hidden lg:block">
              <ConscienceMonitor data={data.conscienceMatrix} score={data.scoreCard} />
          </div>
      </div>

      {/* MAIN STAGE */}
      <div className="flex-1 order-1 lg:order-2 flex flex-col h-full">
          {/* Breadcrumbs / Mobile Toggle */}
          <div className="mb-4 flex items-center justify-between lg:hidden">
              <button onClick={() => setSidebarOpen(true)} className="p-2 bg-white dark:bg-white/10 rounded-lg">
                  <Menu className="w-5 h-5 text-emerald-500" />
              </button>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{activeView}</span>
          </div>

          <div id="view-stage" className="bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-white/5 rounded-3xl p-4 md:p-8 shadow-2xl relative min-h-[700px] flex-1 overflow-y-auto custom-scrollbar">
              
              {/* --- VIEW ROUTER --- */}
              {activeView === 'summary' && (
                  <div className="space-y-8 animate-fadeIn pb-12">
                      <ExecutiveSummaryWidget data={data} />
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                          <LiterarySalonWidget data={data} />
                          {/* Quick Actions */}
                          <div className="grid grid-cols-1 gap-4">
                              <div className="p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl border border-blue-500/20">
                                  <h4 className="text-blue-400 font-bold mb-2">الشبكة المعرفية</h4>
                                  <p className="text-xs text-slate-400 mb-4">تحليل البنى الذهنية والمنطقية.</p>
                                  <button onClick={() => setActiveView('cognitive')} className="text-xs bg-blue-500 text-white px-4 py-2 rounded-lg font-bold">فتح الملف</button>
                              </div>
                              <div className="p-6 bg-gradient-to-br from-rose-500/10 to-orange-500/10 rounded-2xl border border-rose-500/20">
                                  <h4 className="text-rose-400 font-bold mb-2">المحراب النفسي</h4>
                                  <p className="text-xs text-slate-400 mb-4">كشف الدوافع الخفية والصدمات.</p>
                                  <button onClick={() => setActiveView('psyche')} className="text-xs bg-rose-500 text-white px-4 py-2 rounded-lg font-bold">فتح الملف</button>
                              </div>
                          </div>
                      </div>
                  </div>
              )}

              {/* Modules */}
              {activeView === 'council' && <CouncilRoom text={inputText} analysis={data} />}
              {activeView === 'timemachine' && <TimeMachine chrono={data.chronoField} forge={data.inventionForge} />}
              
              {/* Faculties */}
              {activeView === 'cognitive' && <CognitiveView data={data} onConsult={handleConsult} />}
              {activeView === 'psyche' && <PsycheView data={data} onConsult={handleConsult} />}
              {activeView === 'systems' && <SystemsView data={data} onConsult={handleConsult} />}
              {activeView === 'philosophy' && <PhilosophyView data={data} onConsult={handleConsult} />}
              {activeView === 'critique' && <CritiqueView data={data} onConsult={handleConsult} />}
              {activeView === 'innovation' && <InnovationView data={data} onConsult={handleConsult} />}
              {activeView === 'ethics' && <EthicsView data={data} onConsult={handleConsult} />}

              {/* Global Report Trigger */}
              <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/5 flex justify-center">
                  <button onClick={onShowReport} className="group relative px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-emerald-500 transition-all overflow-hidden">
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                      <Scroll className="w-5 h-5 relative z-10" /> 
                      <span className="relative z-10">استخراج المخطوطات النهائية (The Final Codex)</span>
                  </button>
              </div>
          </div>
      </div>
    </div>
  );
};
