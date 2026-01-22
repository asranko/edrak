
import React, { useState } from 'react';
import { Clock, AlertTriangle, Zap, PenTool, GitFork, Cog, CircuitBoard, TrendingUp, ChevronDown, ChevronUp, FileText, Lightbulb, Target, Layers } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts';

// Types (expanded to match the new schema)
interface TimelineScenario {
  year: number;
  scenarioName: string;
  description: string;
  probability: number;
  triggerEvent: string;
  chainOfEvents?: string[];
  keyActors?: string[];
  systemicImpacts?: string;
}

interface ChronoField {
  utopianTimeline: TimelineScenario;
  dystopianTimeline: TimelineScenario;
  blackSwanTimeline: TimelineScenario;
  convergenceAnalysis?: string;
}

interface PatentDraft {
  title: string;
  problemSolved: string;
  technicalMechanism: string;
  feasibility: string;
  marketAnalysis?: string;
  competitiveAdvantage?: string;
  implementationRoadmap?: string[];
}

interface InventionForge {
  generatedPatents: PatentDraft[];
  selfEvolutionSuggestion: string;
  paradigmShifts?: string[];
  futureResearchDirections?: string[];
}

interface Props {
  chrono: ChronoField;
  forge: InventionForge;
}

// ============================================================================
// TIMELINE CARD - FULL SUBSTANCE, NO DECORATION
// ============================================================================

const TimelineCard: React.FC<{ data: TimelineScenario; type: 'utopia' | 'dystopia' | 'swan' }> = ({ data, type }) => {
  const [expanded, setExpanded] = useState(false);
  
  const colorMap = {
    utopia: { bg: 'bg-cyan-950', border: 'border-cyan-700', text: 'text-cyan-400', icon: Zap },
    dystopia: { bg: 'bg-red-950', border: 'border-red-700', text: 'text-red-400', icon: AlertTriangle },
    swan: { bg: 'bg-purple-950', border: 'border-purple-700', text: 'text-purple-400', icon: GitFork }
  };
  
  const config = colorMap[type];
  const Icon = config.icon;

  return (
    <div className={`${config.bg} ${config.border} border-2 rounded-lg p-6 space-y-4`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Icon className={`w-5 h-5 ${config.text}`} />
            <h3 className="text-xl font-bold text-white">{data.scenarioName}</h3>
          </div>
          <div className="flex gap-4 text-xs text-gray-400">
            <span>السنة: {data.year}</span>
            <span>الاحتمالية: {data.probability}%</span>
          </div>
        </div>
        <button 
          onClick={() => setExpanded(!expanded)}
          className={`${config.text} hover:bg-white/10 p-2 rounded transition-colors`}
        >
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {/* Core Description - Always Visible */}
      <div className="bg-black/30 p-4 rounded border border-white/10">
        <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
          {data.description}
        </p>
      </div>

      {/* Trigger Event */}
      <div className="border-t border-white/10 pt-4">
        <div className="text-xs font-bold text-gray-400 mb-2">⚡ الحدث المحفز (Trigger Event)</div>
        <p className="text-sm text-white bg-black/20 p-3 rounded">
          {data.triggerEvent}
        </p>
      </div>

      {/* Expanded Content - Deep Analysis */}
      {expanded && (
        <div className="space-y-4 animate-fadeIn border-t border-white/10 pt-4">
          {/* Chain of Events */}
          {data.chainOfEvents && data.chainOfEvents.length > 0 && (
            <div>
              <div className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                سلسلة الأحداث السببية (Causal Chain)
              </div>
              <div className="space-y-2">
                {data.chainOfEvents.map((event, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className={`${config.text} font-mono text-xs mt-1 font-bold min-w-[30px]`}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="flex-1 bg-black/20 p-3 rounded text-sm text-gray-300">
                      {event}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Actors */}
          {data.keyActors && data.keyActors.length > 0 && (
            <div>
              <div className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-2">
                <Target className="w-4 h-4" />
                الفاعلون الرئيسيون (Key Actors)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {data.keyActors.map((actor, i) => (
                  <div key={i} className="bg-black/20 p-3 rounded text-sm text-gray-300">
                    {actor}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Systemic Impacts */}
          {data.systemicImpacts && (
            <div>
              <div className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-2">
                <GitFork className="w-4 h-4" />
                التأثيرات النظامية (Systemic Impacts)
              </div>
              <div className="bg-black/20 p-4 rounded text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                {data.systemicImpacts}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// PATENT CARD - COMPLETE TECHNICAL BLUEPRINT
// ============================================================================

const PatentCard: React.FC<{ patent: PatentDraft; index: number }> = ({ patent, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-slate-950 border-2 border-blue-700 rounded-lg p-6 space-y-4 font-mono">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-blue-700/50 pb-4">
        <div className="flex-1">
          <div className="text-xs text-blue-400 mb-1">مسودة براءة اختراع رقم #{String(index + 1).padStart(3, '0')}</div>
          <h3 className="text-lg font-bold text-white">{patent.title}</h3>
        </div>
        <button 
          onClick={() => setExpanded(!expanded)}
          className="text-blue-400 hover:bg-blue-900/30 p-2 rounded transition-colors"
        >
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {/* Problem Solved */}
      <div>
        <div className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          المشكلة التقنية (Technical Contradiction)
        </div>
        <p className="text-sm text-gray-300 bg-black/30 p-3 rounded leading-relaxed">
          {patent.problemSolved}
        </p>
      </div>

      {/* Technical Mechanism */}
      <div>
        <div className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-2">
          <CircuitBoard className="w-4 h-4" />
          الآلية التقنية (TRIZ Principle)
        </div>
        <p className="text-sm text-white bg-blue-950/30 p-3 rounded border-l-4 border-blue-500 leading-relaxed">
          {patent.technicalMechanism}
        </p>
      </div>

      {/* Feasibility */}
      <div className="flex items-center justify-between bg-black/30 p-3 rounded">
        <span className="text-xs text-gray-400 font-bold">تقييم الجدوى (Feasibility)</span>
        <span className="text-sm text-green-400 font-bold">{patent.feasibility}</span>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="space-y-4 animate-fadeIn border-t border-blue-700/50 pt-4">
          {/* Market Analysis */}
          {patent.marketAnalysis && (
            <div>
              <div className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                تحليل السوق (Market Analysis)
              </div>
              <p className="text-sm text-gray-300 bg-black/30 p-3 rounded leading-relaxed">
                {patent.marketAnalysis}
              </p>
            </div>
          )}

          {/* Competitive Advantage */}
          {patent.competitiveAdvantage && (
            <div>
              <div className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                الميزة التنافسية (Competitive Edge)
              </div>
              <p className="text-sm text-gray-300 bg-black/30 p-3 rounded leading-relaxed">
                {patent.competitiveAdvantage}
              </p>
            </div>
          )}

          {/* Implementation Roadmap */}
          {patent.implementationRoadmap && patent.implementationRoadmap.length > 0 && (
            <div>
              <div className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                خارطة التنفيذ (Implementation Roadmap)
              </div>
              <div className="space-y-2">
                {patent.implementationRoadmap.map((phase, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="text-blue-400 font-bold text-xs mt-1 min-w-[60px]">
                      المرحلة {i + 1}
                    </div>
                    <div className="flex-1 bg-black/30 p-3 rounded text-sm text-gray-300">
                      {phase}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export const TimeMachine: React.FC<Props> = ({ chrono, forge }) => {
  const [tab, setTab] = useState<'timelines' | 'patents' | 'meta'>('timelines');

  // Generate realistic probability curve data
  const startYear = new Date().getFullYear();
  const graphData = [];
  const duration = 25;

  for (let i = 0; i <= duration; i++) {
    const year = startYear + i;
    const progress = i / duration;
    
    // Realistic S-curve growth instead of linear
    const sCurve = (x: number) => 1 / (1 + Math.exp(-10 * (x - 0.5)));
    
    graphData.push({
      year,
      utopia: Math.round(sCurve(progress) * chrono.utopianTimeline.probability),
      dystopia: Math.round(sCurve(progress * 1.2) * chrono.dystopianTimeline.probability),
      swan: Math.round(Math.random() * chrono.blackSwanTimeline.probability * progress),
    });
  }

  return (
    <div className="min-h-screen p-6 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Clock className="w-12 h-12 text-cyan-400" />
          <div>
            <h1 className="text-4xl font-black text-white">آلة الزمن ومسبك الواقع</h1>
            <p className="text-gray-400 text-sm mt-1">
              Time Machine & Reality Forge - محاكاة الأكوان المتعددة وتوليد الملكية الفكرية
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-white/10">
          <button
            onClick={() => setTab('timelines')}
            className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${
              tab === 'timelines'
                ? 'border-cyan-500 text-cyan-400 bg-cyan-950/30'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            الأفق الزمني (Chrono)
          </button>
          <button
            onClick={() => setTab('patents')}
            className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${
              tab === 'patents'
                ? 'border-blue-500 text-blue-400 bg-blue-950/30'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            مسبك الاختراعات (Forge)
          </button>
          <button
            onClick={() => setTab('meta')}
            className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${
              tab === 'meta'
                ? 'border-purple-500 text-purple-400 bg-purple-950/30'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            التحليل الميتا (Meta-Analysis)
          </button>
        </div>
      </div>

      {/* Content */}
      {tab === 'timelines' && (
        <div className="space-y-8">
          {/* Probability Wave Chart */}
          <div className="bg-slate-950 border border-white/20 rounded-lg p-6">
            <h3 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              موجات الاحتمالية الزمنية (Temporal Probability Waves)
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={graphData}>
                  <defs>
                    <linearGradient id="utopiaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dystopiaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="swanGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="year" stroke="#64748b" />
                  <YAxis stroke="#64748b" unit="%" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="utopia"
                    stroke="#06b6d4"
                    fill="url(#utopiaGrad)"
                    name="يوتوبيا"
                  />
                  <Area
                    type="monotone"
                    dataKey="dystopia"
                    stroke="#ef4444"
                    fill="url(#dystopiaGrad)"
                    name="ديستوبيا"
                  />
                  <Area
                    type="monotone"
                    dataKey="swan"
                    stroke="#a855f7"
                    fill="url(#swanGrad)"
                    name="البجعة السوداء"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <TimelineCard data={chrono.utopianTimeline} type="utopia" />
            <TimelineCard data={chrono.dystopianTimeline} type="dystopia" />
            <TimelineCard data={chrono.blackSwanTimeline} type="swan" />
          </div>

          {/* Convergence Analysis */}
          {chrono.convergenceAnalysis && (
            <div className="bg-slate-950 border border-purple-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-purple-400 mb-4 flex items-center gap-2">
                <GitFork className="w-5 h-5" />
                تحليل التقارب الزمني (Convergence Analysis)
              </h3>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {chrono.convergenceAnalysis}
              </p>
            </div>
          )}
        </div>
      )}

      {tab === 'patents' && (
        <div className="space-y-8">
          {/* Patents Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {forge.generatedPatents.map((patent, i) => (
              <PatentCard key={i} patent={patent} index={i} />
            ))}
          </div>

          {/* Self Evolution */}
          <div className="bg-purple-950 border-2 border-purple-700 rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Cog className="w-6 h-6 text-purple-400" />
              <h3 className="text-lg font-bold text-purple-400">
                بروتوكول التطور الذاتي (Self-Evolution Protocol)
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {forge.selfEvolutionSuggestion}
            </p>
          </div>
        </div>
      )}

      {tab === 'meta' && (
        <div className="space-y-8">
          {/* Paradigm Shifts */}
          {forge.paradigmShifts && forge.paradigmShifts.length > 0 && (
            <div className="bg-slate-950 border border-cyan-700 rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                التحولات النموذجية (Paradigm Shifts)
              </h3>
              <div className="space-y-4">
                {forge.paradigmShifts.map((shift, i) => (
                  <div key={i} className="bg-black/30 p-4 rounded border-l-4 border-cyan-500">
                    <div className="text-xs text-cyan-400 font-bold mb-2">تحول #{i + 1}</div>
                    <p className="text-gray-300 leading-relaxed">{shift}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Future Research Directions */}
          {forge.futureResearchDirections && forge.futureResearchDirections.length > 0 && (
            <div className="bg-slate-950 border border-blue-700 rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-bold text-blue-400 flex items-center gap-2">
                <Target className="w-5 h-5" />
                اتجاهات البحث المستقبلية (Future Research Directions)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {forge.futureResearchDirections.map((direction, i) => (
                  <div key={i} className="bg-black/30 p-4 rounded">
                    <div className="text-xs text-blue-400 font-bold mb-2">اتجاه #{i + 1}</div>
                    <p className="text-sm text-gray-300 leading-relaxed">{direction}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
