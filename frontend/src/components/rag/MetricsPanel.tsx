import React from 'react';
import type { LiveMetrics } from '../../types/rag';

interface MetricsPanelProps {
  metrics: LiveMetrics;
}

export const MetricsPanel: React.FC<MetricsPanelProps> = ({ metrics }) => {
  return (
    <div className="glass-panel rounded-2xl p-4 border border-white/10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 font-mono text-xs shadow-xl">
      <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
        <span className="text-[10px] text-slate-400 block uppercase">DOCUMENTS</span>
        <span className="text-sm font-bold text-white">{metrics.documentCount}</span>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
        <span className="text-[10px] text-slate-400 block uppercase">CHUNKS</span>
        <span className="text-sm font-bold text-cyan-400">{metrics.chunkCount}</span>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
        <span className="text-[10px] text-slate-400 block uppercase">RETRIEVED (TOP_K)</span>
        <span className="text-sm font-bold text-blue-400">{metrics.candidatesRetrieved}</span>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
        <span className="text-[10px] text-slate-400 block uppercase">RERANKED (FINAL_K)</span>
        <span className="text-sm font-bold text-purple-400">{metrics.rerankedContextChunks}</span>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
        <span className="text-[10px] text-slate-400 block uppercase">RERANK LATENCY</span>
        <span className="text-sm font-bold text-emerald-400">{metrics.rerankingLatencyMs}ms</span>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/30 space-y-0.5">
        <span className="text-[10px] text-slate-400 block uppercase">TOTAL LATENCY</span>
        <span className="text-sm font-bold text-cyan-300">{(metrics.totalLatencyMs / 1000).toFixed(2)}s</span>
      </div>
    </div>
  );
};
