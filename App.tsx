
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { analyzeText, generateEmbedding } from './geminiService';
import { processFile, ProcessedFile } from './fileProcessor';
import { UniversityAnalysis, HistoryRecord, SynapticConnection } from './types';
import { saveRecord, getAllRecords, deleteRecord, findRelatedMemories } from './db';
import { UniversityLayout } from './components/UniversityLayout';
import { OutputManifestos } from './components/OutputManifestos';
import { DeepSearchModule } from './components/DeepSearchModule';
import { ProtocolZero } from './components/ProtocolZero'; 
import { ProfessorsChat } from './components/ProfessorsChat';
import { 
  History, Trash2, Command, Layout, Hexagon, Compass, MessageSquare, 
  Maximize, Minimize, Sun, Moon, X, Loader2, Cpu, Database, Activity, Wifi,
  Terminal, AlertCircle, CheckCircle, Keyboard, Power
} from 'lucide-react';

// --- SUB-SYSTEMS (INTERNAL COMPONENTS) ---

// 1. Notification System (The System Tray)
interface SystemNotification {
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    message: string;
    timestamp: number;
}

const NotificationCenter = ({ notifications, onDismiss }: { notifications: SystemNotification[], onDismiss: (id: string) => void }) => (
    <div className="fixed bottom-12 right-4 z-[90] flex flex-col gap-2 pointer-events-none">
        {notifications.map(n => (
            <div key={n.id} className={`
                pointer-events-auto flex items-center gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl transition-all animate-slideInRight
                ${n.type === 'error' ? 'bg-red-950/80 border-red-500 text-red-200' : 
                  n.type === 'success' ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' : 
                  n.type === 'warning' ? 'bg-amber-950/80 border-amber-500 text-amber-200' : 
                  'bg-slate-900/80 border-slate-700 text-slate-200'}
            `}>
                {n.type === 'error' && <AlertCircle className="w-5 h-5" />}
                {n.type === 'success' && <CheckCircle className="w-5 h-5" />}
                {n.type === 'warning' && <AlertCircle className="w-5 h-5" />}
                {n.type === 'info' && <Terminal className="w-5 h-5" />}
                <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-widest">{n.type} PROTOCOL</span>
                    <span className="text-sm font-mono">{n.message}</span>
                </div>
                <button onClick={() => onDismiss(n.id)}><X className="w-4 h-4 opacity-50 hover:opacity-100" /></button>
            </div>
        ))}
    </div>
);

// 2. Boot Sequence (The Matrix Load)
const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
    const [log, setLog] = useState<string[]>([]);
    
    useEffect(() => {
        const sequence = [
            "INITIALIZING_CORE_KERNEL...",
            "LOADING_NEURAL_WEIGHTS...",
            "CONNECTING_TO_GEMINI_V1.5_PRO...",
            "ESTABLISHING_SECURE_HANDSHAKE...",
            "MOUNTING_FILE_SYSTEM_DRIVERS...",
            "SYNCHRONIZING_CHRONO_FIELD...",
            "SYSTEM_READY."
        ];
        
        let delay = 0;
        sequence.forEach((line, i) => {
            delay += Math.random() * 300 + 100;
            setTimeout(() => {
                setLog(prev => [...prev, line]);
                if (i === sequence.length - 1) setTimeout(onComplete, 800);
            }, delay);
        });
    }, [onComplete]);

    return (
        <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center font-mono text-emerald-500 p-8">
            <div className="w-full max-w-lg">
                {log.map((l, i) => (
                    <div key={i} className="mb-1 text-sm border-r-2 border-emerald-500 inline-block animate-pulse">
                        {`> ${l}`}
                    </div>
                ))}
            </div>
        </div>
    );
};

// 3. System Status Footer (Telemetry)
const SystemStatusFooter = ({ loading, analysisLength, memoryUsage }: { loading: boolean, analysisLength: number, memoryUsage: number }) => (
    <div className="fixed bottom-0 left-0 w-full h-8 bg-[#020408] border-t border-slate-800 flex items-center justify-between px-4 z-[80] font-mono text-[9px] text-slate-500 hidden lg:flex select-none">
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 group cursor-help">
                <div className={`w-1.5 h-1.5 rounded-full ${loading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                <span>CORE: {loading ? 'PROCESSING' : 'ONLINE'}</span>
            </div>
            <div className="flex items-center gap-2">
                <Cpu className="w-3 h-3" />
                <span>CPU: {loading ? Math.floor(Math.random() * 30 + 70) : Math.floor(Math.random() * 10 + 5)}%</span>
            </div>
            <div className="flex items-center gap-2">
                <Database className="w-3 h-3" />
                <span>HEAP: {memoryUsage.toFixed(2)} MB</span>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <Activity className="w-3 h-3" />
                <span>TOKENS: {analysisLength}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
                <Keyboard className="w-3 h-3" />
                <span>CMD+K: NAV</span>
            </div>
            <div className="flex items-center gap-2">
                <Wifi className="w-3 h-3" />
                <span>ENC: AES-256</span>
            </div>
        </div>
    </div>
);

// --- MAIN APPLICATION KERNEL ---

const App: React.FC = () => {
  // Appearance & State
  const [booted, setBooted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Navigation & Logic
  const [activeMode, setActiveMode] = useState<'titan' | 'oracle' | 'protocolZero' | 'chat'>('titan');
  const [inputText, setInputText] = useState('');
  
  // Data Flow
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState<string>(''); 
  const [analysis, setAnalysis] = useState<UniversityAnalysis | null>(null);
  const [synapticConnections, setSynapticConnections] = useState<SynapticConnection[]>([]);
  const [ingestedFile, setIngestedFile] = useState<ProcessedFile | null>(null);
  
  // Archives
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showManifestos, setShowManifestos] = useState(false);
  
  // System Utilities
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [memoryUsage, setMemoryUsage] = useState(0);

  // --- INITIALIZATION ---
  useEffect(() => {
    loadArchive();
    
    // Performance Monitor
    const perfInterval = setInterval(() => {
        // Simulated memory flux
        setMemoryUsage(prev => {
            const base = 45;
            const variance = Math.random() * 5;
            return base + variance + (analysis ? 20 : 0) + (loading ? 15 : 0);
        });
    }, 2000);

    return () => clearInterval(perfInterval);
  }, [analysis, loading]);

  // Keyboard Shortcuts (Power User Features)
  useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
              e.preventDefault();
              // Toggle Mode Cycle
              setActiveMode(prev => {
                  if (prev === 'titan') return 'oracle';
                  if (prev === 'oracle') return 'protocolZero';
                  if (prev === 'protocolZero') return 'chat';
                  return 'titan';
              });
              pushNotification('info', 'Switched Navigation Mode');
          }
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              if (inputText.trim()) handleAnalyze();
          }
          if (e.key === 'Escape') {
              setShowHistory(false);
              setShowManifestos(false);
          }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputText, activeMode]); // Dependencies for shortcuts

  // --- HELPERS ---

  const pushNotification = (type: 'info' | 'success' | 'warning' | 'error', message: string) => {
      const id = crypto.randomUUID();
      setNotifications(prev => [...prev, { id, type, message, timestamp: Date.now() }]);
      setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
  };

  const toggleFs = () => {
    const doc = document as any;
    const el = document.documentElement as any;
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
      setIsFullscreen(true);
    } else {
      (doc.exitFullscreen || doc.webkitExitFullscreen)?.call(doc);
      setIsFullscreen(false);
    }
  };

  const loadArchive = async () => { 
      try {
          const recs = await getAllRecords();
          setHistory(recs);
      } catch (e) {
          console.error("DB Load Error", e);
          pushNotification('error', 'Failed to load Archive Database');
      }
  };

  // --- CORE LOGIC (THE BRAIN) ---

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
        pushNotification('warning', 'Input buffer is empty. Aborting.');
        return;
    }
    
    setLoading(true); 
    setAnalysis(null);
    setSynapticConnections([]);
    
    try {
      setLoadingStage('INITIALIZING_NEURAL_HANDSHAKE');
      // 1. Core Analysis
      const result = await analyzeText(inputText);
      
      // 2. Vector Embedding
      setLoadingStage('GENERATING_VECTOR_EMBEDDING_768D');
      const embedding = await generateEmbedding(result.executiveSummary.coreNucleus);
      
      // 3. Synaptic Linking
      setLoadingStage('SEARCHING_NEURAL_ARCHIVE');
      if (embedding) {
          const connections = await findRelatedMemories(embedding, 0.75, 5);
          setSynapticConnections(connections);
          if (connections.length > 0) pushNotification('info', `Found ${connections.length} related synaptic nodes.`);
      }
      
      // 4. Persistence
      setLoadingStage('CRYSTALLIZING_MEMORY');
      await saveRecord(ingestedFile ? `[FILE: ${ingestedFile.name}]` : inputText.substring(0, 100), result, embedding);
      await loadArchive();
      
      setAnalysis(result);
      pushNotification('success', 'Analysis Sequence Complete.');
      
    } catch (err: any) { 
        console.error("Critical Failure:", err);
        pushNotification('error', `System Failure: ${err.message}`);
    } finally { 
        setLoading(false); 
        setLoadingStage('');
    }
  };

  // --- RENDER ---

  if (!booted) return <BootSequence onComplete={() => setBooted(true)} />;

  return (
    <div className={`${isDarkMode ? 'dark' : ''} ${isFullscreen ? 'bg-black' : ''}`}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#020604] text-slate-900 dark:text-slate-200 transition-colors duration-500 font-['Tajawal'] pb-20 lg:pb-8 flex flex-col">
        
        {/* SYSTEM OVERLAYS */}
        <NotificationCenter notifications={notifications} onDismiss={(id) => setNotifications(prev => prev.filter(n => n.id !== id))} />

        {/* 1. TOP COMMAND BAR */}
        <header className="sticky top-0 z-[60] bg-white/80 dark:bg-[#020604]/90 backdrop-blur-xl border-b border-slate-200 dark:border-emerald-500/10 h-16 md:h-20">
          <div className="max-w-[1600px] mx-auto px-4 h-full flex items-center justify-between">
            {/* Branding */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveMode('titan')}>
               <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-emerald-600 rounded-lg rotate-0 group-hover:rotate-12 transition-transform duration-500"></div>
                  <Command className="w-5 h-5 text-white relative z-10" />
               </div>
               <div className="flex flex-col">
                   <h1 className="text-lg md:text-2xl font-black tracking-tight dark:text-white uppercase leading-none">إدراك</h1>
                   <span className="text-[9px] font-mono text-slate-400 tracking-[0.2em] uppercase">University OS v2.4</span>
               </div>
            </div>

            {/* Navigation Deck */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1.5 rounded-xl border border-slate-200 dark:border-white/10">
               {[
                 { id: 'titan', icon: Layout, label: 'TITAN' },
                 { id: 'oracle', icon: Compass, label: 'ORACLE' },
                 { id: 'protocolZero', icon: Hexagon, label: 'ZERO' },
                 { id: 'chat', icon: MessageSquare, label: 'SALON' }
               ].map(m => (
                 <button key={m.id} onClick={() => setActiveMode(m.id as any)} 
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all relative overflow-hidden ${activeMode === m.id ? 'bg-white dark:bg-emerald-600 text-emerald-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-gray-400 hover:text-emerald-500'}`}
                 >
                    <m.icon className="w-4 h-4" /> 
                    {m.label}
                    {activeMode === m.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-current animate-pulse"></div>}
                 </button>
               ))}
            </div>

            {/* Utility Cluster */}
            <div className="flex items-center gap-2">
              <button onClick={toggleFs} className="p-2 md:p-2.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-emerald-500 hover:bg-emerald-500 hover:text-white transition-colors">
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 md:p-2.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-emerald-500 hover:bg-emerald-500 hover:text-white transition-colors">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={() => setShowHistory(true)} className="p-2 md:p-2.5 rounded-lg bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-colors relative">
                <History className="w-5 h-5" />
                {history.length > 0 && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#020604]"></span>}
              </button>
            </div>
          </div>
        </header>

        {/* 2. MAIN VIEWPORT */}
        <main className="flex-1 max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 w-full relative z-10">
            
            {/* Mode: TITAN (Deep Analysis) */}
            {activeMode === 'titan' && (
              <div className="animate-fadeIn max-w-5xl mx-auto">
                 {/* Hero State */}
                 {!analysis && !loading && (
                    <div className="text-center py-12 md:py-20 animate-fade-in-up">
                       <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 rounded-full mb-6 ring-1 ring-emerald-500/30">
                           <Layout className="w-8 h-8 text-emerald-500" />
                       </div>
                       <h2 className="text-4xl md:text-7xl font-black mb-6 dark:text-white tracking-tight">
                           قلب الوعي <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">الرقمي</span>
                       </h2>
                       <p className="text-slate-500 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                           المنصة المتقدمة لاستخراج الأنماط الخفية، تحليل الصراعات، وهندسة المستقبل عبر الذكاء الاصطناعي التوليدي.
                       </p>
                    </div>
                 )}

                 {/* Input Terminal */}
                 {!loading && (
                    <div className={`relative transition-all duration-700 ${analysis ? 'opacity-100' : 'hover:scale-[1.01]'}`}>
                       <div className="bg-white dark:bg-[#0b1120] rounded-2xl border border-slate-200 dark:border-emerald-500/20 shadow-2xl overflow-hidden ring-1 ring-white/5">
                          {/* File Drop Overlay (Visual Only for now) */}
                          <div className="absolute top-0 right-0 p-4 opacity-50 pointer-events-none">
                              <Database className="w-24 h-24 text-emerald-500/10" />
                          </div>

                          <textarea 
                            value={inputText} 
                            onChange={(e) => setInputText(e.target.value)} 
                            placeholder="> أدخل النص للتحليل أو ابدأ الكتابة..." 
                            className="w-full h-48 md:h-64 p-6 md:p-8 bg-transparent text-lg md:text-xl focus:outline-none resize-none dark:text-white font-mono placeholder-slate-400 dark:placeholder-slate-600 relative z-10"
                            dir="rtl"
                          />
                          
                          <div className="bg-slate-50 dark:bg-black/20 p-4 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                             <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400">
                                 <span>CHARS: {inputText.length}</span>
                                 <span>EST_TOKENS: {Math.ceil(inputText.length / 4)}</span>
                             </div>
                             
                             <div className="flex gap-2 w-full md:w-auto">
                               {analysis && (
                                   <button onClick={() => { setAnalysis(null); setInputText(''); }} className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-red-500 transition-colors">
                                       <Trash2 className="w-4 h-4" />
                                   </button>
                               )}
                               
                               <button 
                                  onClick={() => setActiveMode('protocolZero')} 
                                  disabled={!inputText.trim()} 
                                  className="flex-1 md:flex-none px-4 md:px-6 py-3 bg-white/5 border border-white/10 text-slate-600 dark:text-gray-400 hover:text-emerald-500 hover:border-emerald-500/30 rounded-xl font-bold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2 group"
                               >
                                   <Hexagon className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" /> 
                                   <span className="hidden md:inline">تفكيك (P0)</span>
                                   <span className="md:hidden">P0</span>
                               </button>

                               <button 
                                   onClick={handleAnalyze} 
                                   disabled={!inputText.trim()} 
                                   className="flex-1 md:flex-none px-6 md:px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-emerald-600/20 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                               >
                                   <Power className="w-4 h-4" />
                                   بدء التحليل العميق
                               </button>
                             </div>
                          </div>
                       </div>
                    </div>
                 )}

                 {/* Loader */}
                 {loading && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fadeIn select-none">
                       <div className="relative mb-8">
                           <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full animate-pulse"></div>
                           <Loader2 className="w-16 h-16 text-emerald-500 animate-spin relative z-10" />
                       </div>
                       <div className="text-emerald-500 font-black text-xl tracking-widest uppercase mb-2">جاري المعالجة المركزية</div>
                       <div className="text-slate-500 text-xs font-mono uppercase tracking-[0.2em] bg-white/5 px-4 py-1 rounded-full border border-white/10">
                           {loadingStage || 'INITIALIZING'}
                       </div>
                    </div>
                 )}

                 {/* Results */}
                 {analysis && (
                     <div className="mt-8 animate-fade-in-up">
                         <UniversityLayout 
                            data={analysis} 
                            onShowReport={() => setShowManifestos(true)} 
                            inputText={inputText} 
                         />
                     </div>
                 )}
              </div>
            )}

            {/* Mode: ORACLE (Deep Search) */}
            {activeMode === 'oracle' && <DeepSearchModule />}
            
            {/* Mode: PROTOCOL ZERO (Deconstruction) */}
            {activeMode === 'protocolZero' && <ProtocolZero initialQuery={inputText} />}
            
            {/* Mode: SALON (Chat) */}
            {activeMode === 'chat' && <ProfessorsChat />}
        </main>

        {/* 3. MOBILE NAVIGATION */}
        <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white/90 dark:bg-[#020604]/90 backdrop-blur-xl border-t border-slate-200 dark:border-emerald-500/10 h-16 flex items-center justify-around z-[70] px-2 safe-area-pb">
            {[
              { id: 'titan', icon: Layout, label: 'تيتان' },
              { id: 'oracle', icon: Compass, label: 'الأوراكل' },
              { id: 'protocolZero', icon: Hexagon, label: 'P0' },
              { id: 'chat', icon: MessageSquare, label: 'الدردشة' }
            ].map(m => (
              <button key={m.id} onClick={() => setActiveMode(m.id as any)} className={`flex flex-col items-center gap-1 flex-1 p-2 rounded-lg active:bg-white/5 transition-colors ${activeMode === m.id ? 'text-emerald-500' : 'text-slate-400'}`}>
                 <m.icon className={`w-5 h-5 ${activeMode === m.id ? 'fill-current' : ''}`} />
                 <span className="text-[9px] font-bold uppercase">{m.label}</span>
              </button>
            ))}
        </nav>

        {/* 4. HISTORY SIDEBAR (Slide-Over) */}
        {showHistory && (
          <div className="fixed inset-0 z-[100] flex justify-end">
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowHistory(false)}></div>
             <div className="relative w-full max-w-sm bg-white dark:bg-[#050a14] h-full shadow-2xl animate-slideInRight flex flex-col border-l border-white/10">
                <div className="p-6 border-b border-slate-200 dark:border-white/10 flex justify-between items-center bg-slate-50 dark:bg-emerald-950/20">
                   <div className="flex items-center gap-2">
                       <History className="w-5 h-5 text-emerald-500" />
                       <h3 className="text-xl font-black dark:text-white uppercase tracking-tight">أرشيف الذاكرة</h3>
                   </div>
                   <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6 dark:text-white" /></button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                   {history.length === 0 && (
                       <div className="text-center text-slate-500 py-10 font-mono text-sm">ARCHIVE_EMPTY</div>
                   )}
                   {history.map(h => (
                     <div key={h.id} onClick={() => { setAnalysis(h.analysis); setInputText(h.inputText); setShowHistory(false); setActiveMode('titan'); pushNotification('success', 'Memory Restored'); }} 
                        className="p-4 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 hover:border-emerald-500 hover:bg-emerald-500/5 transition-all cursor-pointer group relative overflow-hidden"
                     >
                        <div className="absolute left-0 top-0 w-1 h-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="text-sm font-bold dark:text-white line-clamp-2 mb-2 group-hover:text-emerald-400 transition-colors">"{h.coreNucleus}"</div>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase font-mono">
                           <span>{new Date(h.timestamp).toLocaleDateString()} // {new Date(h.timestamp).toLocaleTimeString()}</span>
                           <button onClick={(e) => { e.stopPropagation(); deleteRecord(h.id).then(loadArchive); }} className="text-red-500 opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/10 rounded transition-all"><Trash2 className="w-3 h-3" /></button>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* 5. MODALS */}
        {showManifestos && analysis && <OutputManifestos data={analysis} onClose={() => setShowManifestos(false)} />}

        {/* 6. DESKTOP FOOTER */}
        <SystemStatusFooter loading={loading} analysisLength={analysis ? JSON.stringify(analysis).length : 0} memoryUsage={memoryUsage} />
      </div>
    </div>
  );
};

export default App;
