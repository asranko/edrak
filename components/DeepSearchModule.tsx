
import React, { useState } from 'react';
import { performDeepSearch } from '../geminiService';
import { DeepSearchResponse } from '../types';
import { Search, Globe, BookOpen, Clock, AlertTriangle, ArrowRight, ExternalLink, Zap, Compass, Share2, Layers, Loader2 } from 'lucide-react';

export const DeepSearchModule: React.FC = () => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<DeepSearchResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!query.trim()) return;
        setLoading(true); setError(null); setResult(null);
        try {
            const data = await performDeepSearch(query);
            setResult(data);
        } catch (err: any) { setError(err.message); } finally { setLoading(false); }
    };

    return (
        <div className="animate-fadeIn max-w-6xl mx-auto space-y-8 pb-20 lg:pb-0">
            {/* Header Area */}
            <div className="text-center py-8 md:py-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 text-[10px] font-mono uppercase tracking-widest mb-6">
                    <Compass className="w-4 h-4" /> Oracle Inference
                </div>
                <h2 className="text-3xl md:text-6xl font-black dark:text-white mb-4">محرك البحث <span className="text-amber-500">الاستخباراتي</span></h2>
                <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-lg">توليف البيانات الحية من الويب وتحويلها إلى تقارير أكاديمية معمقة.</p>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSearch} className="relative group max-w-3xl mx-auto">
                <div className="absolute inset-0 bg-amber-500/20 blur-2xl group-hover:bg-amber-500/30 transition-all rounded-full opacity-0 group-hover:opacity-100"></div>
                <div className="relative bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-amber-500/20 rounded-2xl flex p-2 shadow-2xl">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="اطرح سؤالاً بحثياً معقداً..."
                        className="flex-1 bg-transparent px-4 py-4 text-lg md:text-xl dark:text-white focus:outline-none"
                        dir="rtl"
                    />
                    <button type="submit" disabled={loading || !query.trim()} className="bg-amber-500 text-black px-6 md:px-10 rounded-xl font-bold flex items-center gap-2 transition-transform active:scale-95 disabled:opacity-50">
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
                        <span className="hidden md:inline">استنتاج</span>
                    </button>
                </div>
            </form>

            {error && (
                <div className="bg-red-500/10 border-l-4 border-red-500 p-6 text-red-500 rounded-r-xl max-w-3xl mx-auto">
                    {error}
                </div>
            )}

            {loading && (
                <div className="text-center py-20 animate-pulse">
                    <div className="w-20 h-20 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mx-auto mb-6"></div>
                    <div className="text-amber-500 font-bold text-sm tracking-widest">جاري البحث العميق وتوليف المصادر...</div>
                </div>
            )}

            {result && !loading && (
                <div className="space-y-6 md:space-y-10 animate-fade-in-up">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Summary */}
                        <div className="lg:col-span-2 bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-amber-500/20 p-6 md:p-10 rounded-3xl shadow-xl">
                            <h3 className="text-amber-500 font-bold uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                                <Zap className="w-4 h-4" /> الخلاصة التحليلية
                            </h3>
                            <p className="text-lg md:text-2xl font-light leading-relaxed dark:text-gray-200 text-justify mb-8">{result.directAnswer}</p>
                            <div className="flex flex-wrap gap-2">
                                {(Array.isArray(result.keyFacts) ? result.keyFacts : []).map((f, i) => (
                                    <span key={i} className="px-3 py-1 bg-amber-500/5 border border-amber-500/20 text-amber-500 text-[10px] rounded-lg">{f}</span>
                                ))}
                            </div>
                        </div>

                        {/* Sources */}
                        <div className="bg-white dark:bg-[#050a14] border border-slate-200 dark:border-white/5 p-6 rounded-3xl shadow-xl overflow-hidden flex flex-col">
                            <h3 className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                                <BookOpen className="w-4 h-4" /> التوثيق المصدري
                            </h3>
                            <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1 max-h-[400px]">
                                {(Array.isArray(result.sources) ? result.sources : []).map((s, i) => (
                                    <a key={i} href={s.uri} target="_blank" className="block p-3 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/10 hover:border-amber-500 transition-all group">
                                        <div className="text-[11px] font-bold dark:text-gray-300 line-clamp-1 mb-1 group-hover:text-amber-500">{s.title}</div>
                                        <div className="text-[9px] text-slate-400 truncate">{s.uri}</div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Full Report */}
                    <div className="bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-white/5 p-6 md:p-12 rounded-3xl shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent"></div>
                        <h2 className="text-2xl font-bold dark:text-white mb-8 border-b dark:border-white/10 pb-4 flex items-center gap-3">
                            <Layers className="w-6 h-6 text-amber-500" /> التقرير البحثي المتكامل
                        </h2>
                        <div className="prose prose-sm md:prose-lg dark:prose-invert max-w-none text-slate-700 dark:text-gray-300 leading-relaxed font-serif text-justify whitespace-pre-wrap">
                            {result.comprehensiveReport}
                        </div>
                    </div>

                    {/* Timeline & Conflicts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
                        <div className="bg-white dark:bg-[#0b1221] p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl">
                            <h3 className="text-blue-500 font-bold text-xs uppercase mb-6 flex items-center gap-2"><Clock className="w-4 h-4" /> التسلسل التاريخي</h3>
                            <div className="space-y-6 relative border-r-2 border-slate-200 dark:border-white/5 mr-2 pr-6">
                                {(Array.isArray(result.timelineEvents) ? result.timelineEvents : []).map((e, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -right-[31px] top-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white dark:border-[#0b1221]"></div>
                                        <div className="text-[10px] font-bold text-blue-500 mb-1">{e.date}</div>
                                        <div className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">{e.event}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#0b1221] p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl">
                            <h3 className="text-red-500 font-bold text-xs uppercase mb-6 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> التضاد المعرفي</h3>
                            <div className="space-y-3">
                                {(Array.isArray(result.conflictingViewpoints) ? result.conflictingViewpoints : []).map((v, i) => (
                                    <div key={i} className="p-4 bg-red-500/5 border border-red-500/10 rounded-2xl text-xs md:text-sm text-slate-600 dark:text-gray-300 leading-relaxed italic">
                                        "{v}"
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
