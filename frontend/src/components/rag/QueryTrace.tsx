import React from 'react';
import { Terminal, CheckCircle2, Clock, ShieldAlert, RefreshCw } from 'lucide-react';
import type { PipelineTraceStep } from '../../types/rag';

interface QueryTraceProps {
  traceSteps: PipelineTraceStep[];
  activeRoute?: 'RAG' | 'GENERAL' | 'BLOCKED';
}

export const QueryTrace: React.FC<QueryTraceProps> = ({ traceSteps, activeRoute = 'RAG' }) => {
  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-[640px] shadow-2xl relative">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-purple-400" />
          <span className="text-white font-bold">3D RAG Architecture Execution Trace</span>
        </div>
        <span className="text-cyan-400 text-[10px] font-bold">ROUTE: {activeRoute}</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 font-mono text-xs pr-1">
        {traceSteps.map((step) => {
          let badgeStyle = "bg-slate-900 border-white/10 text-slate-400";
          let icon = <Clock className="w-3.5 h-3.5 text-slate-500" />;

          if (step.status === 'RUNNING') {
            badgeStyle = "bg-cyan-500/20 border-cyan-500/50 text-cyan-300 animate-pulse shadow-lg shadow-cyan-500/10";
            icon = <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />;
          } else if (step.status === 'COMPLETED') {
            badgeStyle = "bg-emerald-500/15 border-emerald-500/40 text-emerald-300";
            icon = <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
          } else if (step.status === 'SKIPPED') {
            badgeStyle = "bg-slate-900/40 border-white/5 text-slate-600 opacity-50";
            icon = <Clock className="w-3.5 h-3.5 text-slate-600" />;
          } else if (step.status === 'BLOCKED') {
            badgeStyle = "bg-red-500/20 border-red-500/50 text-red-300";
            icon = <ShieldAlert className="w-3.5 h-3.5 text-red-400" />;
          }

          return (
            <div
              key={step.id}
              className={`p-3 rounded-xl border flex items-center justify-between transition-all ${badgeStyle}`}
            >
              <div className="flex items-center space-x-3">
                {icon}
                <div>
                  <div className="text-[11px] font-bold">{step.stageName || step.name}</div>
                  {step.details && <div className="text-[10px] text-cyan-400 mt-0.5">{step.details}</div>}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-black/40 block">
                  {step.status}
                </span>
                {step.latencyMs && (
                  <span className="text-[9px] text-slate-400">{step.latencyMs}ms</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 text-[10px] font-mono text-slate-400 flex items-center justify-between">
        <span>LangGraph State Graph Engine</span>
        <span className="text-cyan-400">Zero Hallucination Grounding</span>
      </div>
    </div>
  );
};
