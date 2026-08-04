import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Database, GitMerge, Cpu, Terminal, Zap } from 'lucide-react';
import { PipelineParticleCanvas } from '../3d/PipelineParticleCanvas';
import type { ViewMode } from '../../types/rag';

interface HeroSectionProps {
  viewMode: ViewMode;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ viewMode, onExplore }) => {
  const techBadges = [
    { name: 'LangGraph', color: 'border-purple-500/40 text-purple-300 bg-purple-500/10' },
    { name: 'LangChain', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10' },
    { name: 'FAISS', color: 'border-blue-500/40 text-blue-300 bg-blue-500/10' },
    { name: 'BM25', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10' },
    { name: 'Mistral Embeddings', color: 'border-amber-500/40 text-amber-300 bg-amber-500/10' },
    { name: 'Groq LLM', color: 'border-rose-500/40 text-rose-300 bg-rose-500/10' },
    { name: 'Cross-Encoder', color: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10' },
  ];

  return (
    <section id="hero" className="relative w-full min-h-[90vh] flex flex-col justify-center px-4 lg:px-12 py-12 overflow-hidden bg-grid-pattern bg-radial-glow">
      <PipelineParticleCanvas />

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-10 text-center lg:text-left">
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 shadow-lg shadow-cyan-500/10">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="font-bold tracking-wider">OFFLINE INDEXING PIPELINE</span>
          </div>

          <span className="text-slate-600 font-sans hidden sm:inline">•</span>

          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 shadow-lg shadow-purple-500/10">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
            <span className="font-bold tracking-wider">ONLINE INFERENCE AGENT</span>
          </div>
        </div>

        <div className="space-y-4 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-white leading-tight">
            Conversational{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Hybrid RAG
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            An intelligent retrieval system combining semantic search, lexical retrieval, cross-encoder reranking, conversational memory, query routing, guardrails, and LLM generation.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
          {techBadges.map((badge, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition-all hover:scale-105 cursor-default ${badge.color}`}
            >
              {badge.name}
            </span>
          ))}
        </div>

        <div className="w-full glass-panel rounded-2xl p-6 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
                End-to-End System Architecture Flow
              </span>
            </div>
            <span className="text-[11px] font-mono text-cyan-400">
              {viewMode === 'ENGINEERING' ? 'Low-Level Technical Nodes' : 'Executive High-Level View'}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-7 gap-3 relative text-center">
            <div className="group p-3 rounded-xl bg-slate-900/80 border border-cyan-500/30 hover:border-cyan-400 transition-all flex flex-col items-center justify-center">
              <Database className="w-6 h-6 text-cyan-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">Documents</span>
              <span className="text-[10px] text-slate-400">PDF / DOCX / TXT</span>
            </div>

            <div className="group p-3 rounded-xl bg-slate-900/80 border border-blue-500/30 hover:border-blue-400 transition-all flex flex-col items-center justify-center">
              <Cpu className="w-6 h-6 text-blue-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">Indexing</span>
              <span className="text-[10px] text-slate-400">Chunk + Embed</span>
            </div>

            <div className="group p-3 rounded-xl bg-slate-900/80 border border-purple-500/30 hover:border-purple-400 transition-all flex flex-col items-center justify-center">
              <GitMerge className="w-6 h-6 text-purple-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">Hybrid Retrieval</span>
              <span className="text-[10px] text-slate-400">FAISS + BM25</span>
            </div>

            <div className="group p-3 rounded-xl bg-slate-900/80 border border-emerald-500/30 hover:border-emerald-400 transition-all flex flex-col items-center justify-center">
              <Sparkles className="w-6 h-6 text-emerald-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">Reranking</span>
              <span className="text-[10px] text-slate-400">Cross-Encoder</span>
            </div>

            <div className="group p-3 rounded-xl bg-slate-900/80 border border-indigo-500/30 hover:border-indigo-400 transition-all flex flex-col items-center justify-center">
              <Terminal className="w-6 h-6 text-indigo-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">LangGraph</span>
              <span className="text-[10px] text-slate-400">Agent Router</span>
            </div>

            <div className="group p-3 rounded-xl bg-slate-900/80 border border-rose-500/30 hover:border-rose-400 transition-all flex flex-col items-center justify-center">
              <Cpu className="w-6 h-6 text-rose-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">LLM Engine</span>
              <span className="text-[10px] text-slate-400">Groq LLM</span>
            </div>

            <div className="group p-3 rounded-xl bg-slate-900/80 border border-amber-500/30 hover:border-amber-400 transition-all flex flex-col items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-amber-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-mono font-semibold text-slate-200">Grounded Response</span>
              <span className="text-[10px] text-slate-400">Zero Hallucination</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <button
            onClick={onExplore}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center space-x-2 group"
          >
            <span>Explore Interactive Pipeline</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#live-sandbox"
            className="px-6 py-3.5 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-200 font-semibold text-sm transition-all flex items-center space-x-2"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>Launch Live Sandbox</span>
          </a>
        </div>
      </div>
    </section>
  );
};
