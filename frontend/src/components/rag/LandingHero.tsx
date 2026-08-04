import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { KnowledgeCore } from '../three/KnowledgeCore';
import { UploadCloud, Terminal, Sparkles, ArrowRight } from 'lucide-react';

interface LandingHeroProps {
  onStartUpload: () => void;
  onExploreArchitecture: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onStartUpload,
  onExploreArchitecture,
}) => {
  const [coreHovered, setCoreHovered] = useState<boolean>(false);

  return (
    <section className="relative w-full min-h-[92vh] flex flex-col justify-center items-center px-4 lg:px-12 py-12 overflow-hidden bg-grid-pattern bg-radial-glow">
      <div
        className="absolute inset-0 z-0 cursor-pointer"
        onPointerEnter={() => setCoreHovered(true)}
        onPointerLeave={() => setCoreHovered(false)}
      >
        <Canvas camera={{ position: [0, 0, 7.5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f2fe" />
          <KnowledgeCore hovered={coreHovered} />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full text-center space-y-8 pointer-events-none">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-950/80 border border-cyan-500/30 backdrop-blur-md shadow-xl text-xs font-mono text-cyan-300 pointer-events-auto">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span>PRODUCTION-READY CONVERSATIONAL HYBRID RAG SYSTEM</span>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Your Documents.{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Your Knowledge.
            </span><br />
            Retrieved Intelligently.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Upload your documents and explore them through a conversational Hybrid RAG engine powered by semantic search, lexical retrieval, neural reranking and agentic orchestration.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pointer-events-auto">
          {[
            'LangGraph Agent',
            'FAISS Vector Index',
            'BM25 Lexical Index',
            'Cross-Encoder Reranker',
            'Mistral Embeddings',
            'Groq LLM',
            'Input Guardrails'
          ].map((badge, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-lg bg-slate-900/80 border border-white/10 text-slate-300 text-xs font-mono"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 pointer-events-auto">
          <button
            onClick={onStartUpload}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center space-x-2.5 group"
          >
            <UploadCloud className="w-5 h-5 text-slate-950" />
            <span>Upload Knowledge</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreArchitecture}
            className="px-8 py-4 rounded-2xl bg-slate-950/80 border border-white/10 hover:border-cyan-500/40 text-slate-200 font-semibold text-sm transition-all backdrop-blur-md flex items-center space-x-2.5"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>Explore Architecture</span>
          </button>
        </div>
      </div>
    </section>
  );
};
