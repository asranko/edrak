
import React from 'react';
import { GroundingChunk } from '../types';
import { Globe, ExternalLink, ShieldCheck } from 'lucide-react';

interface Props {
  chunks?: GroundingChunk[];
}

export const GroundingWidget: React.FC<Props> = ({ chunks }) => {
  if (!chunks || chunks.length === 0) return null;

  return (
    <div className="bg-[#050a14] border-t border-white/10 p-4">
        <div className="flex items-center gap-2 mb-3">
            <Globe className="w-3 h-3 text-green-500" />
            <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">
                التأريض المعرفي النشط
            </span>
            <div className="h-px flex-1 bg-green-500/20"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {chunks.map((chunk, i) => (
                chunk.web && (
                    <a 
                        key={i} 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 hover:border-green-500/30 transition-all group"
                    >
                        <span className="text-xs text-gray-400 truncate max-w-[80%] group-hover:text-green-300">
                            {chunk.web.title}
                        </span>
                        <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-green-500" />
                    </a>
                )
            ))}
        </div>
        <div className="mt-2 text-[9px] text-gray-600 font-mono text-center">
            موثق عبر فهرس بحث جوجل • مطابق مع التحليل العميق
        </div>
    </div>
  );
};
