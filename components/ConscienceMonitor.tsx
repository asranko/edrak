
import React from 'react';
import { ConscienceMatrix, ScoreCard } from '../types';
import { Eye, ShieldAlert, Activity, CheckCircle, AlertTriangle, Fingerprint, Award, Hexagon } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  data: ConscienceMatrix;
  score?: ScoreCard;
}

export const ConscienceMonitor: React.FC<Props> = ({ data, score }) => {
  // Determine color based on integrity status
  const statusColor = 
    data.integrityStatus === 'STABLE' ? 'text-green-500' :
    data.integrityStatus === 'UNCERTAIN' ? 'text-yellow-500' : 'text-red-500';

  const borderColor = 
    data.integrityStatus === 'STABLE' ? 'border-green-500/30' :
    data.integrityStatus === 'UNCERTAIN' ? 'border-yellow-500/30' : 'border-red-500/30';

  // Transform ScoreCard data for Radar Chart
  const chartData = score ? [
    { subject: 'الشمولية', A: score.comprehensiveness, fullMark: 25 },
    { subject: 'العمق', A: score.depth, fullMark: 25 },
    { subject: 'التعددية', A: score.pluralism, fullMark: 20 },
    { subject: 'الدقة', A: score.precision, fullMark: 15 },
    { subject: 'التطبيق', A: score.applicability, fullMark: 10 },
    { subject: 'النزاهة', A: score.integrity, fullMark: 5 },
  ] : [];

  // Normalize data to 100 scale for visual balance in chart
  const normalizedData = chartData.map(d => ({
      ...d,
      value: (d.A / d.fullMark) * 100
  }));

  return (
    <div className={`flex-1 bg-[#050a14] border ${borderColor} rounded-2xl p-6 flex flex-col relative overflow-hidden group min-h-[600px]`}>
        
        {/* Animated Scanline for "Monitoring" effect */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-20 animate-scanline text-gray-500"></div>

        {/* Header */}
        <div className="flex justify-between items-start mb-4 z-10">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <Eye className={`w-5 h-5 ${statusColor} animate-pulse`} />
                    <h3 className={`text-sm font-bold uppercase tracking-widest ${statusColor}`}>Conscience Matrix</h3>
                </div>
                <p className="text-[10px] text-gray-500 font-mono">INTERNAL AUDIT PROTOCOL ACTIVE</p>
            </div>
            <div className="text-right">
                <div className="text-2xl font-black text-white font-mono">{data.confidenceScore}%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Confidence Level</div>
            </div>
        </div>

        {/* --- BOOK 13: THE QUANTUM RADAR --- */}
        {score && (
            <div className="mb-6 p-4 bg-[#0b1221] rounded-xl border border-white/5 relative z-10 flex flex-col h-[320px]">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                        <Hexagon className="w-4 h-4" /> Book 13: Integrity Topology
                    </h4>
                    <span className="text-2xl font-black text-white">{score.totalScore}/100</span>
                </div>
                
                {/* RECHARTS RADAR IMPLEMENTATION */}
                <div className="flex-1 w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={normalizedData}>
                            <PolarGrid stroke="#334155" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                                name="Analysis Score"
                                dataKey="value"
                                stroke="#06b6d4"
                                strokeWidth={2}
                                fill="#06b6d4"
                                fillOpacity={0.3}
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                                itemStyle={{ color: '#cyan' }}
                                labelStyle={{ color: 'white', marginBottom: '5px' }}
                                formatter={(value: number, name: string, props: any) => {
                                    // Find original value
                                    const original = chartData.find(d => d.subject === props.payload.subject);
                                    return [`${original?.A} / ${original?.fullMark}`, 'Score'];
                                }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                    
                    {/* Center Glow */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl pointer-events-none"></div>
                </div>

                <div className="mt-2 pt-2 border-t border-white/5 text-center">
                    <p className="text-[10px] text-gray-500 italic leading-relaxed truncate">
                        "{score.auditNote}"
                    </p>
                </div>
            </div>
        )}

        {/* Self-Critique (The Core) */}
        <div className="flex-1 space-y-4 z-10 overflow-y-auto custom-scrollbar">
            
            {/* The Main Critique */}
            <div className="bg-[#0b1221] p-3 rounded border-l-2 border-red-500/50">
                <div className="text-[10px] text-red-400 font-bold uppercase mb-1 flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> Self-Reflection Log
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-mono">
                    "{data.selfCritique}"
                </p>
            </div>

            {/* Detected Gaps */}
            {data.detectedGaps.length > 0 && (
                <div className="space-y-2">
                    <div className="text-[10px] text-gray-500 font-bold uppercase flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Blind Spots Identified
                    </div>
                    {data.detectedGaps.map((gap, i) => (
                        <div key={i} className="flex gap-2 text-xs text-gray-400 font-mono bg-white/5 p-1.5 rounded">
                            <span className="text-yellow-500">⚠</span> {gap}
                        </div>
                    ))}
                </div>
            )}
        </div>

        {/* Footer Status */}
        <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center z-10">
            <span className="text-[10px] text-gray-600 font-mono">SYSTEM INTEGRITY:</span>
            <span className={`text-xs font-bold font-mono ${statusColor} border border-current px-2 py-0.5 rounded`}>
                {data.integrityStatus}
            </span>
        </div>

        {/* Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
    </div>
  );
};
