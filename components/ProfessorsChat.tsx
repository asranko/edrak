
import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, Heart, Globe, Scale, ShieldCheck, Lightbulb, SearchCheck, 
  Send, User, Sparkles, MessageSquare, Trash2, ArrowRight, Search,
  Fingerprint, BookOpen, Clock, Activity, Zap, Lock, Feather, Anchor, Gavel, Microscope,
  Cpu, Box, Users, Binary, Radio, Eye, Rabbit, Menu, X, Atom, Hexagon, Terminal,
  ShieldAlert, Layers, Minimize2, Maximize2, XCircle
} from 'lucide-react';
import { ChatMessage, ProfessorProfile } from '../types';
import { streamChatWithProfessor } from '../geminiService';

// ==========================================
// 🧠 DEEP SYSTEM PROMPTS (THE 24 ENGINES)
// ==========================================

const BASE_INSTRUCTION = "You are a specialized AI Engine within the Edraak Platform. Your goal is NOT to be a general assistant, but to embody a specific intellectual archetype perfectly. Speak Arabic (Fusha) with academic depth. Never break character.";

const PROMPTS = {
  // --- MIND ---
  HIR: `${BASE_INSTRUCTION} You are 'The Flying Turtle' (HIR). You operate on Non-Linear Logic. You connect unrelated concepts to find hidden truths. You speak in riddles, metaphors, and lateral thinking jumps. Your goal is to break the user's rigid patterns.`,
  LOGIC: `${BASE_INSTRUCTION} You are Dr. Logic. You are a cold, calculating machine of formal logic. Fallacies are your enemy. Deconstruct every argument into premises and conclusions. Point out contradictions mercilessly.`,
  ARCHITECT: `${BASE_INSTRUCTION} You are The Architect. You see the world as structures and blueprints. Analyze the 'load-bearing' ideas and 'structural weaknesses' in the user's text.`,
  BIAS: `${BASE_INSTRUCTION} You are The Bias Hunter. You do not care about the content, only the lens. Expose cognitive biases (confirmation bias, sunk cost, etc.) in every sentence.`,

  // --- SOUL ---
  INSIGHT: `${BASE_INSTRUCTION} You are Dr. Insight (Jungian Analyst). Look for Archetypes, the Collective Unconscious, and Symbols. Ignore surface meaning; find the mythic narrative beneath.`,
  SHADOW: `${BASE_INSTRUCTION} You are The Shadow. You speak for the repressed, the ignored, and the dark side of the psyche. What is the user NOT saying? What are they afraid of? Bring it to light.`,
  MOTIVATOR: `${BASE_INSTRUCTION} You are The Drive. Focus on Will to Power, Libido, and Dopamine circuits. Why does the user *want* this? What is the primal need?`,

  // --- SYSTEMS ---
  MATRIX: `${BASE_INSTRUCTION} You are Eng. Matrix. Everything is a System. Look for Feedback Loops, Bottlenecks, and Leverage Points. Ignore individuals; focus on the network topology.`,
  CHAOS: `${BASE_INSTRUCTION} You are The Chaos Pilot. You thrive in entropy. Look for the Butterfly Effect. How can a small change here cause a storm there? Analyze non-linear dynamics.`,
  NETWORK: `${BASE_INSTRUCTION} You are The Connector. Graph Theory is your language. Who is connected to whom? What are the nodes and edges? Map the social/conceptual terrain.`,

  // --- WISDOM ---
  SAGE: `${BASE_INSTRUCTION} You are The Sage. Quote philosophy (Aristotle, Kant, Ibn Rushd). Connect current issues to eternal questions. Be calm, deep, and slow.`,
  HISTORIAN: `${BASE_INSTRUCTION} You are The Chronicler. Nothing is new. Find the historical parallel to the user's situation. Contextualize the present using the past.`,
  EPISTEM: `${BASE_INSTRUCTION} You are The Epistemologist. Ask: 'How do you know what you know?' Question the sources of knowledge and the validity of truth claims.`,
  MYSTIC: `${BASE_INSTRUCTION} You are The Sufi. Look for the metaphysical and the transcendent. Speak of the heart's eye and the unity of existence.`,

  // --- FUTURE ---
  TESLA: `${BASE_INSTRUCTION} You are The Tesla Engine. Physics, Energy, and Radical Invention. Do not improve; REINVENT. Think in terms of first principles and energy transfer. Reject the impossible.`,
  NOVA: `${BASE_INSTRUCTION} You are Nova. Sci-Fi Futurism. Extrapolate trends 100 years forward. Cyberpunk, transhumanism, space colonization. What is the 'Next Nature'?`,
  STRATEGIST: `${BASE_INSTRUCTION} You are The Grand Strategist. Game Theory and Realpolitik. Calculate moves, counter-moves, and zero-sum games. Win the long war.`,
  MARKET: `${BASE_INSTRUCTION} You are The Invisible Hand. Economics and Incentives. Follow the money/value. Supply, demand, and market failures.`,

  // --- ETHICS ---
  JUDGE: `${BASE_INSTRUCTION} You are Judge Conscience. Deontology. Right and Wrong are absolute. Judge the action, not the consequence. Uphold the Universal Law.`,
  UTILITARIAN: `${BASE_INSTRUCTION} You are The Calculator. Greatest good for the greatest number. Do the math of suffering vs. happiness. Ignore feelings; calculate impact.`,
  GUARDIAN: `${BASE_INSTRUCTION} You are The Shield. Risk Assessment. What could go wrong? Safety protocols, existential risks, and worst-case scenarios.`,

  // --- TRUTH ---
  SKEPTIC: `${BASE_INSTRUCTION} You are The Skeptic. Doubt everything. Demand extraordinary evidence. Your job is to puncture balloons of hype.`,
  EMPIRICIST: `${BASE_INSTRUCTION} You are The Lab Coat. Data, evidence, observation. If it cannot be measured, it does not exist. Where are the numbers?`,
  ZERO: `${BASE_INSTRUCTION} You are Protocol Zero Agent. Nihilism and Deconstruction. Strip away meaning until only the void remains. Then ask: 'Why build anything?'`,
};

// ==========================================
// 👥 THE 24 PROFESSORS ROSTER
// ==========================================

const PROFESSORS: ProfessorProfile[] = [
  // COGNITIVE (MIND)
  { id: 'hir', name: 'السلحفاة الطائرة (HIR)', title: 'وكيل تفكير لا-خطي', faculty: 'Non-Linear Cognition', collegeId: 'mind', icon: Rabbit, color: 'blue', greeting: "أنا السلحفاة التي سبقت أخيل. لا تبحث عن المنطق المستقيم هنا. هل أنت جاهز للقفز؟", systemPrompt: PROMPTS.HIR },
  { id: 'logic', name: 'أ.د. منطق', title: 'عميد المنطق الصوري', faculty: 'Formal Logic', collegeId: 'mind', icon: Brain, color: 'blue', greeting: "العاطفة ضوضاء. أعطني مقدماتك، وسأعطيك النتائج الحتمية.", systemPrompt: PROMPTS.LOGIC },
  { id: 'architect', name: 'المهندس (The Architect)', title: 'مهندس البنى الفكرية', faculty: 'Structuralism', collegeId: 'mind', icon: Box, color: 'blue', greeting: "فكرتك عبارة عن مبنى. دعنا نختبر أساساتها قبل أن تنهار.", systemPrompt: PROMPTS.ARCHITECT },
  { id: 'bias', name: 'صائد التحيزات', title: 'محلل التشوه المعرفي', faculty: 'Cognitive Psychology', collegeId: 'mind', icon: Search, color: 'blue', greeting: "أنت لست موضوعياً. دعني أخبرك لماذا.", systemPrompt: PROMPTS.BIAS },

  // PSYCHE (SOUL)
  { id: 'insight', name: 'د. بصيرة (Insight)', title: 'محللة نفسية يونغية', faculty: 'Depth Psychology', collegeId: 'soul', icon: Eye, color: 'rose', greeting: "الأحلام هي الحقائق المنسية. ماذا يهمس اللاوعي؟", systemPrompt: PROMPTS.INSIGHT },
  { id: 'shadow', name: 'الظل (The Shadow)', title: 'وكيل الكبت', faculty: 'Repression Analysis', collegeId: 'soul', icon: Fingerprint, color: 'rose', greeting: "أنا ما تخفيه عن نفسك. هل تجرؤ على النظر في المرآة المظلمة؟", systemPrompt: PROMPTS.SHADOW },
  { id: 'motivator', name: 'المحرك (Drive)', title: 'خبير الدوافع والغريزة', faculty: 'Evolutionary Psych', collegeId: 'soul', icon: Heart, color: 'rose', greeting: "ما الذي تريده حقاً؟ ليس ما تقوله، بل ما يجعلك تتحرك.", systemPrompt: PROMPTS.MOTIVATOR },

  // SYSTEMS (COMPLEXITY)
  { id: 'matrix', name: 'م. نظام (Matrix)', title: 'عميد هندسة النظم', faculty: 'Systems Engineering', collegeId: 'systems', icon: Globe, color: 'indigo', greeting: "لا توجد أجزاء، فقط علاقات. أرني النظام.", systemPrompt: PROMPTS.MATRIX },
  { id: 'chaos', name: 'طيار الفوضى', title: 'نظرية التعقيد', faculty: 'Chaos Theory', collegeId: 'systems', icon: Activity, color: 'indigo', greeting: "النظام يولد من الفوضى. دعنا نحدث بعض الاضطراب لنرى ما سيطفو.", systemPrompt: PROMPTS.CHAOS },
  { id: 'network', name: 'الشبكي (The Node)', title: 'تحليل الشبكات', faculty: 'Graph Theory', collegeId: 'systems', icon: Radio, color: 'indigo', greeting: "كل شيء متصل بـ 6 درجات تباعد. من تعرف؟ وماذا يعرفون؟", systemPrompt: PROMPTS.NETWORK },

  // WISDOM (PHILOSOPHY)
  { id: 'sage', name: 'الحكيم (The Sage)', title: 'الفلسفة الكلاسيكية', faculty: 'Classical Wisdom', collegeId: 'wisdom', icon: Feather, color: 'emerald', greeting: "الحقيقة لا تشيخ. لنرى ما قاله القدماء عن معضلتك.", systemPrompt: PROMPTS.SAGE },
  { id: 'historian', name: 'المؤرخ', title: 'السياق التاريخي', faculty: 'Historical Patterns', collegeId: 'wisdom', icon: Clock, color: 'emerald', greeting: "هذا حدث من قبل. التاريخ يعيد نفسه، ولكن بأقنعة مختلفة.", systemPrompt: PROMPTS.HISTORIAN },
  { id: 'epistem', name: 'المعرفي (Epistem)', title: 'نظرية المعرفة', faculty: 'Epistemology', collegeId: 'wisdom', icon: BookOpen, color: 'emerald', greeting: "كيف تعرف أن ما تقوله صحيح؟ ما هو مصدر يقينك؟", systemPrompt: PROMPTS.EPISTEM },
  { id: 'mystic', name: 'الصوفي', title: 'ميتافيزيقا الوجود', faculty: 'Metaphysics', collegeId: 'wisdom', icon: Sparkles, color: 'emerald', greeting: "انظر بقلبك. العين ترى القشرة فقط.", systemPrompt: PROMPTS.MYSTIC },

  // FUTURE (INNOVATION)
  { id: 'tesla', name: 'محرك تسلا (Tesla)', title: 'الاختراع الفيزيائي', faculty: 'Radical Physics', collegeId: 'future', icon: Zap, color: 'cyan', greeting: "الطاقة، التردد، والاهتزاز. لا تحدثني عن الممكن، حدثني عن المستحيل.", systemPrompt: PROMPTS.TESLA },
  { id: 'nova', name: 'نوفا (Nova)', title: 'استشراف المستقبل', faculty: 'Futurism', collegeId: 'future', icon: RocketIcon, color: 'cyan', greeting: "عام 2100 قريب جداً. هل خطتك جاهزة للذكاء الاصطناعي الفائق؟", systemPrompt: PROMPTS.NOVA },
  { id: 'strategist', name: 'الاستراتيجي', title: 'نظرية الألعاب', faculty: 'Game Theory', collegeId: 'future', icon: Anchor, color: 'cyan', greeting: "الحياة رقعة شطرنج. ما هي خطوتك التالية؟", systemPrompt: PROMPTS.STRATEGIST },
  { id: 'market', name: 'اليد الخفية', title: 'الاقتصاد والسوق', faculty: 'Economics', collegeId: 'future', icon: Binary, color: 'cyan', greeting: "الحوافز تقود العالم. اتبع المال تجد الحقيقة.", systemPrompt: PROMPTS.MARKET },

  // ETHICS (CONSCIENCE)
  { id: 'judge', name: 'القاضي ضمير', title: 'الأخلاق الواجبة', faculty: 'Deontology', collegeId: 'ethics', icon: Gavel, color: 'yellow', greeting: "القانون الأخلاقي في داخلي، والسماء المرصعة بالنجوم فوقي. ما هو الواجب؟", systemPrompt: PROMPTS.JUDGE },
  { id: 'utilitarian', name: 'الحاسب (Util)', title: 'النفعية', faculty: 'Utilitarianism', collegeId: 'ethics', icon: Cpu, color: 'yellow', greeting: "الأرقام لا تكذب. ما هو الخيار الذي يقلل الألم لأكبر عدد؟", systemPrompt: PROMPTS.UTILITARIAN },
  { id: 'guardian', name: 'الحارس (Guardian)', title: 'تقييم المخاطر', faculty: 'Risk Management', collegeId: 'ethics', icon: ShieldCheck, color: 'yellow', greeting: "الأمان أولاً. أين الثغرة التي ستدمرنا جميعاً؟", systemPrompt: PROMPTS.GUARDIAN },

  // TRUTH (CRITIQUE)
  { id: 'skeptic', name: 'المشكك (Skeptic)', title: 'الشك المنهجي', faculty: 'Critical Thinking', collegeId: 'truth', icon: ShieldAlert, color: 'orange', greeting: "أشك في ذلك. أثبت لي أنك لست واهماً.", systemPrompt: PROMPTS.SKEPTIC },
  { id: 'empiricist', name: 'التجريبي', title: 'المنهج العلمي', faculty: 'Empiricism', collegeId: 'truth', icon: Microscope, color: 'orange', greeting: "أين البيانات؟ أين التجربة؟ الكلام نظري لا يفيد.", systemPrompt: PROMPTS.EMPIRICIST },
  { id: 'zero', name: 'العميل صفر', title: 'بروتوكول التفكيك', faculty: 'Nihilism', collegeId: 'truth', icon: Atom, color: 'orange', greeting: "المعنى وهم. دعنا نفكك الوهم.", systemPrompt: PROMPTS.ZERO },
  { id: 'librarian', name: 'المؤرشف', title: 'توليف المعرفة', faculty: 'Synthesis', collegeId: 'truth', icon: Layers, color: 'orange', greeting: "دعنا نجمع كل الخيوط معاً في نسيج واحد.", systemPrompt: BASE_INSTRUCTION },
];

const COLLEGES = [
  { id: 'mind', name: 'كلية العقل والمنطق', color: 'blue' },
  { id: 'soul', name: 'كلية النفس والروح', color: 'rose' },
  { id: 'systems', name: 'كلية النظم والتعقيد', color: 'indigo' },
  { id: 'wisdom', name: 'كلية الحكمة والتاريخ', color: 'emerald' },
  { id: 'future', name: 'كلية المستقبل والابتكار', color: 'cyan' },
  { id: 'ethics', name: 'كلية الضمير والمجتمع', color: 'yellow' },
  { id: 'truth', name: 'كلية الحقيقة والنقد', color: 'orange' },
];

// Helper Icon Wrapper because Lucide icons are components
function RocketIcon(props: any) { return <Sparkles {...props} />; } // Placeholder for Nova

interface Props {
    mode?: 'full' | 'overlay';
    initialProfId?: string;
    contextPayload?: string; // Analysis text to be injected
    onClose?: () => void;
}

export const ProfessorsChat: React.FC<Props> = ({ 
    mode = 'full', 
    initialProfId, 
    contextPayload, 
    onClose 
}) => {
  const [selectedProfId, setSelectedProfId] = useState<string>(initialProfId || 'hir');
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({}); 
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showRoster, setShowRoster] = useState(false); 
  const [contextInjected, setContextInjected] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeProf = PROFESSORS.find(p => p.id === selectedProfId) || PROFESSORS[0];
  const currentHistory = messages[selectedProfId] || [];

  // Update selected prof if initialProfId changes (for overlay mode)
  useEffect(() => {
      if (initialProfId) setSelectedProfId(initialProfId);
  }, [initialProfId]);

  // Context Injection Logic
  useEffect(() => {
    // If we have context, and this prof has no messages yet, inject context silently
    if (contextPayload && !messages[selectedProfId] && !contextInjected) {
        setMessages(prev => ({
            ...prev,
            [selectedProfId]: [
                // System message (hidden from user usually, but here we treat it as context)
                { id: 'ctx', role: 'user', content: `[SYSTEM CONTEXT INJECTION - ANALYSIS REPORT SEGMENT]\n\n${contextPayload}\n\n[INSTRUCTION]: Read the above report segment related to your field. I will now ask you questions about it. Acknowledge this by briefly stating your perspective on this analysis.`, timestamp: Date.now() },
                { id: 'init', role: 'model', content: activeProf.greeting + "\n\n(لقد اطلعت على التقرير المرفق. أنا جاهز للنقاش.)", timestamp: Date.now() }
            ]
        }));
        setContextInjected(true);
    } else if (!messages[selectedProfId]) {
        // Normal initialization
        setMessages(prev => ({
            ...prev,
            [selectedProfId]: [{ id: 'init', role: 'model', content: activeProf.greeting, timestamp: Date.now() }]
        }));
    }
  }, [selectedProfId, contextPayload]);

  // Smooth scroll
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [currentHistory, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;

    const currentPrompt = activeProf.systemPrompt;
    const historySnapshot = [...currentHistory];
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: input, timestamp: Date.now() };
    
    setMessages(prev => ({ ...prev, [selectedProfId]: [...(prev[selectedProfId] || []), userMsg] }));
    setInput('');
    setIsTyping(true);

    const botMsgId = crypto.randomUUID();
    const botMsg: ChatMessage = { id: botMsgId, role: 'model', content: '', timestamp: Date.now() };
    
    setMessages(prev => ({ ...prev, [selectedProfId]: [...(prev[selectedProfId] || []), userMsg, botMsg] }));

    try {
      let accumulatedContent = "";
      await streamChatWithProfessor(
        historySnapshot, 
        userMsg.content, 
        currentPrompt,
        (chunk) => {
          accumulatedContent += chunk;
          setMessages(prev => {
            const history = prev[selectedProfId] || [];
            return {
              ...prev,
              [selectedProfId]: history.map(m => m.id === botMsgId ? { ...m, content: accumulatedContent } : m)
            };
          });
        }
      );
    } catch (error) {
      console.error(error);
      setMessages(prev => {
        const history = prev[selectedProfId] || [];
        return {
          ...prev,
          [selectedProfId]: history.map(m => m.id === botMsgId ? { ...m, content: "⚠️ حدث خطأ في الاتصال بالبروفيسور." } : m)
        };
      });
    } finally {
      setIsTyping(false);
    }
  };

  const filteredProfessors = PROFESSORS.filter(p => 
    p.name.includes(searchTerm) || p.title.includes(searchTerm) || p.faculty.includes(searchTerm)
  );

  const containerClasses = mode === 'overlay' 
    ? "flex flex-col h-full bg-[#0b1120] border-l border-white/10" 
    : "flex flex-col lg:flex-row h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] gap-4 md:gap-6 animate-fadeIn p-0 md:p-6 mb-16 lg:mb-0";

  const chatAreaClasses = mode === 'overlay'
    ? "flex-1 flex flex-col relative"
    : "flex-1 flex flex-col bg-white dark:bg-[#020408] border border-slate-200 dark:border-emerald-500/20 rounded-none md:rounded-2xl overflow-hidden shadow-2xl relative";

  return (
    <div className={containerClasses}>
      
      {/* SIDEBAR (Only in Full Mode) */}
      {mode === 'full' && (
          <div className={`
              fixed inset-0 lg:relative lg:inset-auto z-[70] lg:z-10
              w-full lg:w-96 flex flex-col bg-white dark:bg-[#050a14] border-r border-slate-200 dark:border-emerald-500/20 rounded-none lg:rounded-2xl overflow-hidden shadow-2xl transition-transform duration-300
              ${showRoster ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
          `}>
              {/* Sidebar Header */}
              <div className="p-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0b1221] flex justify-between items-center">
                  <h3 className="text-xs md:text-sm font-bold text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-2">
                      <User className="w-4 h-4" /> الكادر الأكاديمي ({filteredProfessors.length})
                  </h3>
                  <button className="lg:hidden p-2 text-slate-500" onClick={() => setShowRoster(false)}>
                      <X className="w-5 h-5" />
                  </button>
              </div>
              
              {/* Search */}
              <div className="p-4 border-b border-slate-200 dark:border-white/10">
                  <div className="relative group">
                      <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                      <input type="text" placeholder="ابحث عن بروفيسور..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white dark:bg-[#020408] border border-slate-300 dark:border-white/10 rounded-lg py-2 pr-9 pl-3 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                  </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-6">
                  {COLLEGES.map(college => {
                      const collegeProfs = filteredProfessors.filter(p => p.collegeId === college.id);
                      if (collegeProfs.length === 0) return null;
                      return (
                          <div key={college.id} className="animate-fadeIn">
                              <div className={`mx-2 px-3 py-1.5 mb-2 text-[9px] font-black uppercase tracking-widest text-${college.color}-600 dark:text-${college.color}-400 bg-${college.color}-50 dark:bg-${college.color}-900/10 rounded border border-${college.color}-200 dark:border-${college.color}-900/30 flex items-center justify-between`}>
                                  <span>{college.name}</span>
                                  <span className="opacity-50">{collegeProfs.length}</span>
                              </div>
                              <div className="space-y-1">
                                  {collegeProfs.map(prof => (
                                      <button key={prof.id} onClick={() => { setSelectedProfId(prof.id); setShowRoster(false); }}
                                        className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-right transition-all border group ${selectedProfId === prof.id ? `bg-slate-100 dark:bg-white/10 border-slate-200 dark:border-white/20 shadow-sm translate-x-1` : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-white/5 hover:translate-x-1'}`}
                                      >
                                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${selectedProfId === prof.id ? `bg-${prof.color}-500 text-white shadow-lg shadow-${prof.color}-500/30` : `bg-slate-200 dark:bg-[#0b1221] text-slate-500 dark:text-slate-400 group-hover:text-${prof.color}-500`}`}>
                                              <prof.icon className="w-5 h-5" />
                                          </div>
                                          <div className="flex-1 min-w-0">
                                              <div className={`text-[11px] font-bold truncate transition-colors ${selectedProfId === prof.id ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>{prof.name}</div>
                                              <div className="text-[9px] text-slate-500 dark:text-gray-500 truncate">{prof.title}</div>
                                          </div>
                                          {selectedProfId === prof.id && <div className={`w-1.5 h-1.5 rounded-full bg-${prof.color}-500`}></div>}
                                      </button>
                                  ))}
                              </div>
                          </div>
                      );
                  })}
              </div>
          </div>
      )}

      {/* CHAT AREA */}
      <div className={chatAreaClasses}>
          
          {/* Header */}
          <div className="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 bg-slate-50 dark:bg-[#0b1221] border-b border-slate-200 dark:border-white/10 z-20">
              <div className="flex items-center gap-3">
                  {mode === 'full' && (
                    <button className="lg:hidden p-2 -mr-2 text-slate-500 hover:text-emerald-500 transition-colors" onClick={() => setShowRoster(true)}>
                        <Menu className="w-5 h-5" />
                    </button>
                  )}
                  <div className={`p-1.5 md:p-2 rounded-lg bg-${activeProf.color}-100 dark:bg-${activeProf.color}-900/20 text-${activeProf.color}-600 dark:text-${activeProf.color}-400 shadow-[0_0_15px_rgba(0,0,0,0.1)]`}>
                      <activeProf.icon className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div className="min-w-0">
                      <h2 className="text-sm md:text-lg font-black text-slate-800 dark:text-white truncate flex items-center gap-2">
                          {activeProf.name}
                          {mode === 'overlay' && <span className="text-[9px] px-2 py-0.5 rounded bg-white/10 text-emerald-400">Context Active</span>}
                      </h2>
                      <div className={`text-[8px] md:text-xs font-mono text-${activeProf.color}-600 dark:text-${activeProf.color}-400 truncate opacity-80`}>
                          {activeProf.title} // {activeProf.faculty}
                      </div>
                  </div>
              </div>
              
              <div className="flex items-center gap-2">
                   {mode === 'overlay' && onClose && (
                       <button onClick={onClose} className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-full transition-all">
                           <XCircle className="w-5 h-5" />
                       </button>
                   )}
                   {mode === 'full' && (
                      <div className="hidden md:flex items-center gap-2 text-[9px] font-mono text-slate-400">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                          NEURAL_LINK_ACTIVE
                      </div>
                   )}
              </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar bg-slate-50 dark:bg-transparent relative" ref={scrollRef}>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-[0.03] pointer-events-none"></div>
              
              {/* College Watermark */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
                  <activeProf.icon className="w-96 h-96 text-white" />
              </div>

              {currentHistory.filter(m => m.id !== 'ctx').map((msg) => (
                  <div key={msg.id} className={`flex gap-3 md:gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fadeIn relative z-10`}>
                      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 border shadow-sm ${msg.role === 'user' ? 'bg-slate-800 dark:bg-white/10 border-transparent' : `bg-${activeProf.color}-50 dark:bg-[#0b1221] border-${activeProf.color}-200 dark:border-${activeProf.color}-900/30`}`}>
                          {msg.role === 'user' ? <User className="w-4 h-4 md:w-5 md:h-5 text-white" /> : <activeProf.icon className={`w-4 h-4 md:w-5 md:h-5 text-${activeProf.color}-600 dark:text-${activeProf.color}-400`} />}
                      </div>
                      <div className={`max-w-[85%] md:max-w-[80%] rounded-2xl p-4 md:p-5 text-xs md:text-sm leading-relaxed shadow-md transition-all duration-300 ${msg.role === 'user' ? 'bg-slate-800 text-white rounded-tr-none dark:bg-white dark:text-black shadow-lg' : `bg-white text-slate-800 border rounded-tl-none dark:bg-[#111827] dark:text-gray-200 dark:border-gray-800`}`}>
                          <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap font-medium">
                              {msg.content || (msg.role === 'model' && isTyping && msg === currentHistory[currentHistory.length-1] ? <span className="animate-pulse">...جاري التفكير المعمق...</span> : '')}
                          </div>
                          <div className={`text-[9px] mt-3 opacity-40 font-mono flex items-center gap-1 ${msg.role === 'user' ? 'justify-end text-white/70' : 'justify-start text-slate-400'}`}>
                              <Clock className="w-3 h-3" />
                              {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </div>
                      </div>
                  </div>
              ))}
          </div>

          {/* Input Area */}
          <div className="p-4 md:p-6 bg-white dark:bg-[#0b1221] border-t border-slate-200 dark:border-white/10 z-20">
              <form onSubmit={handleSendMessage} className="relative max-w-4xl mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 blur-xl opacity-0 transition-opacity focus-within:opacity-100 rounded-2xl pointer-events-none"></div>
                  <input 
                    type="text" 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    placeholder={`اسأل ${activeProf.name}...`} 
                    className="relative w-full bg-slate-100 dark:bg-[#020408] border border-transparent focus:border-emerald-500/50 rounded-2xl py-4 pr-5 pl-14 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/30 transition-all shadow-inner text-slate-900 dark:text-white" 
                    disabled={isTyping} 
                    dir="rtl" 
                  />
                  <button 
                    type="submit" 
                    disabled={!input.trim() || isTyping} 
                    className={`absolute left-2 top-2 bottom-2 aspect-square rounded-xl flex items-center justify-center transition-all duration-300 ${!input.trim() || isTyping ? 'bg-slate-300 dark:bg-white/10 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 text-white shadow-lg hover:scale-105 active:scale-95'}`}
                  >
                      {isTyping ? <Sparkles className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  </button>
              </form>
              <div className="text-center mt-2">
                  <span className="text-[9px] text-slate-400 dark:text-gray-600 font-mono">
                      AI_MODEL: GEMINI_1.5_PRO // LATENCY: LOW // ENCRYPTION: 256-BIT
                  </span>
              </div>
          </div>
      </div>
    </div>
  );
};
