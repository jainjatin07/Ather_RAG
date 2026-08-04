import React from 'react';
import { User, Cpu, FileText, Sparkles } from 'lucide-react';
import type { QueryRoute } from '../types/rag';

interface RouterVisualizationProps {
  activeRoute?: QueryRoute;
  isExecuting?: boolean;
}

export const RouterVisualization: React.FC<RouterVisualizationProps> = ({
  activeRoute = 'RAG',
  isExecuting = false
}) => {
  return (
    <div className="glass-panel rounded-3xl p-6 border border-white/10 backdrop-blur-xl bg-slate-950/80 space-y-6 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-200 font-bold">AI ROUTER INTELLIGENCE</span>
        </div>
        <span className="text-[10px] text-cyan-400 font-bold">
          {isExecuting ? 'ROUTING...' : activeRoute ? `ACTIVE: ${activeRoute}` : 'READY'}
        </span>
      </div>

      <div className="flex flex-col items-center space-y-6 py-2 font-mono text-xs relative">
        <div className="flex flex-col items-center space-y-1">
          <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300">
            <User className="w-5 h-5 text-cyan-400" />
          </div>
          <span className="text-[10px] text-slate-400 font-bold">YOU</span>
        </div>

        <div className="w-0.5 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 relative">
          {isExecuting && (
            <div className="w-2 h-2 rounded-full bg-cyan-400 absolute top-0 -left-[3px] animate-ping" />
          )}
        </div>

        <div className="flex flex-col items-center space-y-1">
          <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all ${
            isExecuting
              ? 'bg-purple-500/20 border-purple-400 text-purple-300 animate-pulse shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 border-purple-500/40 text-purple-400'
          }`}>
            <Cpu className="w-6 h-6" />
          </div>
          <span className="text-[10px] text-purple-300 font-bold">AI ROUTER</span>
        </div>

        <div className="w-full max-w-xs flex justify-between items-center px-6 text-[10px] text-slate-500">
          <span className={activeRoute === 'RAG' ? 'text-cyan-400 font-bold' : ''}>↙ DOCUMENTS</span>
          <span className={activeRoute === 'GENERAL' ? 'text-purple-400 font-bold' : ''}>↘ GENERAL AI</span>
        </div>

        <div className="grid grid-cols-2 gap-8 w-full max-w-sm">
          <div className={`p-4 rounded-2xl border flex flex-col items-center space-y-1 transition-all ${
            activeRoute === 'RAG'
              ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-xl shadow-cyan-500/20 scale-105'
              : 'bg-slate-900/50 border-white/5 text-slate-500 opacity-40'
          }`}>
            <FileText className="w-5 h-5 mb-1" />
            <span className="font-bold text-xs">DOCUMENTS</span>
            <span className="text-[9px] text-cyan-400 font-bold">RAG NODE</span>
            {activeRoute === 'RAG' && (
              <span className="text-[9px] bg-cyan-500/20 px-2 py-0.5 rounded text-cyan-300 mt-1">
                Searching your knowledge
              </span>
            )}
          </div>

          <div className={`p-4 rounded-2xl border flex flex-col items-center space-y-1 transition-all ${
            activeRoute === 'GENERAL'
              ? 'bg-purple-950/80 border-purple-400 text-purple-300 shadow-xl shadow-purple-500/20 scale-105'
              : 'bg-slate-900/50 border-white/5 text-slate-500 opacity-40'
          }`}>
            <Sparkles className="w-5 h-5 mb-1" />
            <span className="font-bold text-xs">AI</span>
            <span className="text-[9px] text-purple-400 font-bold">GENERAL LLM</span>
            {activeRoute === 'GENERAL' && (
              <span className="text-[9px] bg-purple-500/20 px-2 py-0.5 rounded text-purple-300 mt-1">
                Using general knowledge
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
