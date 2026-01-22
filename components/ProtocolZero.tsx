
import React, { useState, useEffect, useRef } from 'react';
import { executeProtocolZero } from '../geminiService';
import { ProtocolZeroResponse, DimensionalLayer } from '../types';
import { 
  Atom, Zap, Loader2, Layers, Activity, Hexagon, Terminal, Database, AlertTriangle, GitMerge
} from 'lucide-react';

interface Props {
    initialQuery?: string;
}

// --- Visual Components ---

const EntropyBar = ({ value, color }: { value: number, color: string }) => (
    <div className="flex items-center gap-2 font-mono text-[10px]">
        <div className="w-12 text-right opacity-50">{value}%</div>
        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div 
                className={`h-full ${color} transition-all duration-1000`} 
                style={{ width: `${value}%` }}
            ></div>
        </div>
    </div>
);

// --- Main Component ---

export const ProtocolZero: React.FC<Props> = ({ initialQuery }) => {
    const [query, setQuery] = useState(initialQuery || '');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ProtocolZeroResponse | null>(null);
    const [activeLayer, setActiveLayer] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);

    // Synchronize prop updates with local state
    useEffect(() => {
        if (initialQuery !== undefined) {
            setQuery(initialQuery);
        }
    }, [initialQuery]);

    const handleExecute = async () => {
        if (!query.trim()) return;
        
        setLoading(true); 
        setResult(null);
        setError(null);
        
        try { 
            const response = await executeProtocolZero(query);
            setResult(response); 
        } catch (e: any) { 
            console.error(e);
            setError(e.message || "An error occurred during protocol execution.");
        } finally { 
            setLoading(false); 
        }
    };

    return (
        <div className="animate-fadeIn w-full min-h-screen bg-black text-white p-4 md:p-8 font-mono relative overflow-hidden">
            
            {/* Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:50px_50px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10 space-y-12 pb-32">
                
                {/* Header */}
                <header className="flex flex-col items-center justify-center pt-10 pb-6 border-b border-white/10">
                    <div className="mb-6" onClick={() => setResult(null)}>
                        <Hexagon className="w-24 h-24 text-white opacity-80" strokeWidth={1} />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-2">Protocol <span className="text-gray-500">Zero</span></h1>
                    <div className="text-xs tracking-[0.2em] text-gray-500 uppercase">
                        Genesis Engine v1.0
                    </div>
                </header>

                {/* Input Section */}
                <section className="max-w-4xl mx-auto">
                    <div className="flex bg-black border border-white/20 rounded-lg overflow-hidden focus-within:border-white/50 transition-colors">
                        <div className="flex items-center justify-center px-6 border-r border-white/10 bg-white/5">
                            <Terminal className="w-5 h-5 text-gray-400" />
                        </div>
                        <input 
                            value={query} 
                            onChange={(e) => setQuery(e.target.value)} 
                            placeholder="Enter variable for deconstruction..." 
                            className="flex-1 bg-transparent text-white p-6 text-xl focus:outline-none font-bold placeholder-gray-800 text-right" 
                            dir="rtl"
                            disabled={loading}
                        />
                        <button 
                            onClick={handleExecute} 
                            disabled={loading || !query} 
                            className="px-8 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "EXECUTE"}
                        </button>
                    </div>
                    
                    {error && (
                        <div className="mt-4 p-4 border border-red-900/50 bg-red-900/10 text-red-500 rounded text-sm font-mono">
                            Error: {error}
                        </div>
                    )}
                </section>

                {/* Results Section */}
                {result && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in-up">
                        
                        {/* Dimensional Layers (Sidebar) */}
                        <div className="lg:col-span-4 space-y-4">
                            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                                <Layers className="w-4 h-4" /> Dimensional Stratigraphy
                            </div>
                            <div className="space-y-3">
                                {result.dimensionalLayers.map((layer, idx) => (
                                    <div 
                                        key={idx} 
                                        onClick={() => setActiveLayer(idx)}
                                        className={`p-5 rounded-xl border transition-all cursor-pointer ${
                                            activeLayer === idx 
                                            ? 'bg-white/10 border-white text-white' 
                                            : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/30'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="text-sm font-bold">{layer.dimension}</h4>
                                            <span className="text-[10px] opacity-50">0{idx+1}</span>
                                        </div>
                                        <div className="space-y-2">
                                            <EntropyBar value={layer.entropyLevel} color="bg-red-500" />
                                            <EntropyBar value={layer.stability} color="bg-blue-500" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Paradigm Shift Score */}
                            <div className="p-6 rounded-xl border border-white/20 bg-white/5 mt-8">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Paradigm Shift</div>
                                    <Activity className="w-4 h-4 text-white" />
                                </div>
                                <div className="text-5xl font-black text-white mb-2">{result.paradigmShiftScore}<span className="text-lg text-gray-600">/100</span></div>
                                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-white" style={{width: `${result.paradigmShiftScore}%`}}></div>
                                </div>
                            </div>
                        </div>

                        {/* Analysis Content (Main) */}
                        <div className="lg:col-span-8 space-y-8">
                            
                            {/* Singularity Point */}
                            <div className="bg-white/5 border border-white/20 p-8 md:p-12 rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <Hexagon className="w-64 h-64" strokeWidth={0.5} />
                                </div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-6 text-white/50">
                                        <GitMerge className="w-5 h-5" />
                                        <span className="text-xs font-bold uppercase tracking-[0.3em]">Singularity Point</span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-serif font-medium leading-tight text-white mb-8 border-l-4 border-white pl-6 italic">
                                        "{result.singularityPoint}"
                                    </h3>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-white/10">
                                        <div>
                                            <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                <AlertTriangle className="w-3 h-3" /> Anti-Thesis
                                            </div>
                                            <p className="text-sm text-gray-400 leading-relaxed">
                                                {result.antiThesis}
                                            </p>
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                <Database className="w-3 h-3" /> Crystallized Truth
                                            </div>
                                            <p className="text-sm text-gray-400 leading-relaxed">
                                                {result.dimensionalLayers[activeLayer]?.crystallizedTruth}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Genesis Manifesto */}
                            <div className="pl-0 md:pl-6 border-l border-white/10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded font-bold text-lg">P0</div>
                                    <h3 className="text-xl font-bold uppercase tracking-tight">Genesis Manifesto</h3>
                                </div>
                                <div className="prose prose-invert prose-lg max-w-none font-serif leading-loose text-gray-300 whitespace-pre-wrap">
                                    {result.genesisManifesto}
                                </div>
                            </div>

                            {/* Unknown Unknowns */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-white/10">
                                {result.unknownUnknowns.map((unknown, i) => (
                                    <div key={i} className="bg-red-950/10 border border-red-900/30 p-4 rounded-xl">
                                        <div className="text-red-500 text-[10px] font-bold uppercase tracking-widest mb-2">Unknown_0{i+1}</div>
                                        <p className="text-xs text-red-200/70 leading-relaxed font-mono">
                                            {unknown}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
