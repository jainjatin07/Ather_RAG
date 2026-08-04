import React from 'react';
import { Terminal } from 'lucide-react';
import type { ViewMode } from '../../types/rag';

interface EngineeringPanelProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  rawUserQuery?: string;
  rewrittenQuery?: string;
  queryRoute?: string;
}

export const EngineeringPanel: React.FC<EngineeringPanelProps> = ({
  viewMode,
  setViewMode,
  rawUserQuery = "What was his 8th semester CGPA?",
  rewrittenQuery = "What was his 8th semester cumulative grade point average (CGPA)?",
  queryRoute = "RAG"
}) => {
  return (
    <div className="glass-panel rounded-2xl p-6 border border-purple-500/30 space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center space-x-3">
          <Terminal className="w-5 h-5 text-purple-400" />
          <div>
            <span className="text-xs font-mono text-purple-400 uppercase">SECTION 29 — DEVELOPER MODE</span>
            <h3 className="text-xl font-heading font-bold text-white">Engineering Pipeline Inspection</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-white/10 rounded-xl p-1 flex font-mono text-xs">
          <button
            onClick={() => setViewMode('USER')}
            className={`px-3 py-1 rounded-lg transition-all ${
              viewMode === 'USER'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            USER VIEW
          </button>
          <button
            onClick={() => setViewMode('ENGINEERING')}
            className={`px-3 py-1 rounded-lg transition-all ${
              viewMode === 'ENGINEERING'
                ? 'bg-purple-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ENGINEERING VIEW
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
          <span className="text-slate-400 text-[10px] uppercase font-bold block">1. RAW INPUT QUERY</span>
          <p className="text-cyan-300 text-[11px]">"{rawUserQuery}"</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
          <span className="text-slate-400 text-[10px] uppercase font-bold block">2. ROUTER CLASSIFICATION</span>
          <div className="flex items-center justify-between">
            <span className="text-purple-300 font-bold">{queryRoute} ROUTE</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">CONFIDENCE 0.99</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
          <span className="text-slate-400 text-[10px] uppercase font-bold block">3. REWRITTEN STANDALONE QUERY</span>
          <p className="text-emerald-300 text-[11px]">"{rewrittenQuery}"</p>
        </div>
      </div>
    </div>
  );
};
