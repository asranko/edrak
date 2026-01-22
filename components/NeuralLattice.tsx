
import React, { useEffect, useState } from 'react';
import { ScoreCard } from '../types';
import { Brain, Heart, Globe, Scale, Lightbulb, ShieldCheck, SearchCheck, Lock, Activity, Zap, Share2 } from 'lucide-react';

interface LatticeProps {
  activeSector: string;
  onSelectSector: (id: string) => void;
  score?: ScoreCard;
}

// Coordinate System for the Neural Map
const NODES = [
  { id: 'cognitive', icon: Brain, label: 'الشبكة العصبية', x: 50, y: 20, color: 'blue' },
  { id: 'psyche', icon: Heart, label: 'المحراب النفسي', x: 20, y: 45, color: 'rose' },
  { id: 'systems', icon: Globe, label: 'المرصد الكوني', x: 80, y: 45, color: 'indigo' },
  { id: 'philosophy', icon: Scale, label: 'أرشيف الحكمة', x: 20, y: 75, color: 'emerald' },
  { id: 'ethics', icon: ShieldCheck, label: 'دستور الأخلاق', x: 80, y: 75, color: 'amber' },
  { id: 'innovation', icon: Lightbulb, label: 'مختبر المستقبل', x: 50, y: 90, color: 'cyan' },
  { id: 'critique', icon: SearchCheck, label: 'بروتوكول التحقق', x: 50, y: 55, color: 'orange' }, // Central Hub
];

const CONNECTIONS = [
  ['cognitive', 'critique'],
  ['cognitive', 'psyche'],
  ['cognitive', 'systems'],
  ['critique', 'philosophy'],
  ['critique', 'ethics'],
  ['critique', 'innovation'],
  ['psyche', 'philosophy'],
  ['systems', 'ethics'],
  ['philosophy', 'innovation'],
  ['ethics', 'innovation']
];

export const NeuralLattice: React.FC<LatticeProps> = ({ activeSector, onSelectSector, score }) => {
  const [pulse, setPulse] = useState(0);

  // Animation Loop for "Living" Feel
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => (p + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const getNodeHealth = (id: string) => {
    if (!score) return 100;
    // Mock mapping score fields to node health for visualization
    switch(id) {
        case 'cognitive': return score.depth * 4; // Scale 25 -> 100
        case 'psyche': return score.depth * 3 + 10;
        case 'systems': return score.comprehensiveness * 4;
        case 'philosophy': return score.depth * 4;
        case 'critique': return score.precision * 6; // Scale 15 -> 90
        case 'innovation': return score.applicability * 10;
        case 'ethics': return score.integrity * 20; // Scale 5 -> 100
        default: return 80;
    }
  };

  return (
    <div className="relative w-full h-[360px] bg-[#020408] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl group select-none">
        
        {/* 1. Grid Background (The Void) */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[length:40px_40px]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-emerald-900/10 to-transparent opacity-50"></div>

        {/* 2. Dynamic SVG Layer (The Synapses) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(16, 185, 129, 0.1)" />
                    <stop offset="50%" stopColor="rgba(16, 185, 129, 0.4)" />
                    <stop offset="100%" stopColor="rgba(16, 185, 129, 0.1)" />
                </linearGradient>
            </defs>
            
            {CONNECTIONS.map(([startId, endId], i) => {
                const start = NODES.find(n => n.id === startId)!;
                const end = NODES.find(n => n.id === endId)!;
                
                // Active flow calculation
                const isActivePath = activeSector === startId || activeSector === endId;
                
                return (
                    <g key={i}>
                        {/* Base Line */}
                        <line 
                            x1={`${start.x}%`} y1={`${start.y}%`} 
                            x2={`${end.x}%`} y2={`${end.y}%`} 
                            stroke={isActivePath ? "url(#lineGrad)" : "rgba(255,255,255,0.05)"}
                            strokeWidth={isActivePath ? 2 : 1}
                        />
                        {/* Data Packet Animation */}
                        {isActivePath && (
                            <circle r="2" fill="#10b981">
                                <animateMotion 
                                    dur={`${2 + (i % 3)}s`} 
                                    repeatCount="indefinite"
                                    path={`M${start.x * 3.5},${start.y * 3.6} L${end.x * 3.5},${end.y * 3.6}`} // Rough coord mapping for SVG (simplified)
                                />
                            </circle>
                        )}
                    </g>
                );
            })}
        </svg>

        {/* 3. Interactive Nodes (The Neurons) */}
        {NODES.map((node) => {
             const isActive = activeSector === node.id;
             const health = getNodeHealth(node.id);
             const isCritical = health < 40;
             const scale = isActive ? 1.2 : 1;
             
             return (
                 <button
                    key={node.id}
                    onClick={() => onSelectSector(node.id)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/node transition-all duration-500 z-10"
                    style={{ left: `${node.x}%`, top: `${node.y}%`, transform: `translate(-50%, -50%) scale(${scale})` }}
                 >
                     {/* Outer Ring (Orbit) */}
                     <div className={`absolute inset-0 rounded-full border border-${node.color}-500/20 transition-all duration-1000 ${isActive ? 'scale-150 opacity-100' : 'scale-100 opacity-0 group-hover/node:scale-125 group-hover/node:opacity-50'}`}></div>
                     
                     {/* The Core */}
                     <div className={`
                        w-12 h-12 rounded-2xl flex items-center justify-center border backdrop-blur-md transition-all duration-300 relative overflow-hidden
                        ${isActive 
                            ? `bg-${node.color}-500/20 border-${node.color}-400 text-${node.color}-300 shadow-[0_0_30px_rgba(var(--${node.color}-500),0.3)]` 
                            : `bg-[#0b1221]/90 border-slate-700 text-slate-500 hover:border-${node.color}-500/50 hover:text-${node.color}-400`
                        }
                     `}>
                         <node.icon className={`w-5 h-5 ${isCritical && !isActive ? 'text-red-500 animate-pulse' : ''}`} />
                         
                         {/* Health Fill (Vertical Bar) */}
                         <div 
                             className={`absolute bottom-0 left-0 w-full bg-${node.color}-500/10 transition-all duration-1000`} 
                             style={{ height: `${health}%` }}
                         ></div>
                     </div>

                     {/* Label */}
                     <div className={`
                        mt-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all duration-300
                        ${isActive 
                            ? `bg-${node.color}-500 text-white border-${node.color}-400` 
                            : `bg-black/50 text-slate-500 border-slate-800 group-hover/node:border-${node.color}-500/30 group-hover/node:text-${node.color}-400`
                        }
                     `}>
                         {node.label}
                     </div>

                     {/* Health Metric Tooltip */}
                     {score && (
                         <div className="absolute top-0 right-0 transform translate-x-full -translate-y-1/2 ml-2 opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none">
                             <div className="bg-black border border-slate-700 text-xs px-2 py-1 rounded text-white font-mono">
                                 INT: {health}%
                             </div>
                         </div>
                     )}
                 </button>
             );
        })}

        {/* 4. System Status Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-1">
             <div className="flex items-center gap-2">
                 <div className={`w-2 h-2 rounded-full ${score ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`}></div>
                 <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                     {score ? 'LATTICE_ACTIVE' : 'SYSTEM_IDLE'}
                 </span>
             </div>
             {score && (
                 <div className="text-[9px] text-slate-500 font-mono pl-4">
                     SYNC_RATE: {pulse}Hz
                 </div>
             )}
        </div>
    </div>
  );
};
