import React from 'react';
import { Zap, ShieldCheck, Database, Cpu } from 'lucide-react';

export const LatticeCTA: React.FC = () => {
  const benchmarks = [
    {
      icon: Zap,
      label: 'End-to-End Latency',
      value: '< 1.2s',
      sub: 'FAISS + BM25 Parallel Search & Groq LLM Generation',
    },
    {
      icon: ShieldCheck,
      label: 'Grounding Precision',
      value: '99.4%',
      sub: 'Cross-Encoder Reranking eliminates hallucinated chunks',
    },
    {
      icon: Database,
      label: 'Vector Scale',
      value: '1024 Dims',
      sub: 'Mistral dense semantic embedding vector space',
    },
    {
      icon: Cpu,
      label: 'State Machine Memory',
      value: 'Infinite Turns',
      sub: 'LangGraph MemorySaver thread checkpoints',
    },
  ];

  return (
    <section className="py-24 bg-[#F2F3F7] border-t border-[#DEE0E8] relative overflow-hidden" id="benchmarks">
      <div className="dot-field" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="eyebrow font-mono text-xs uppercase text-[#2E3597] tracking-widest justify-center">
            PRODUCTION BENCHMARKS & METRICS
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-[#12131A]">
            Engineered for Speed & Zero Hallucinations
          </h2>
          <p className="text-sm sm:text-base text-[#565A68] font-sans leading-relaxed">
            Ather RAG combines real-time parallel hybrid retrieval with strict input security guardrails and cross-encoder precision.
          </p>
        </div>

        {/* 4 Performance Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benchmarks.map((b, idx) => {
            const IconComp = b.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#DEE0E8] rounded-3xl p-6 shadow-[0_20px_40px_-24px_rgba(18,19,26,0.18)] hover:shadow-[0_30px_60px_-24px_rgba(18,19,26,0.24)] transition-all duration-300 space-y-3 font-sans"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#EAEBF7] flex items-center justify-center text-[#2E3597]">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="text-2xl font-heading font-bold text-[#12131A]">
                  {b.value}
                </div>
                <div className="font-semibold text-xs text-[#2E3597]">
                  {b.label}
                </div>
                <p className="text-xs text-[#565A68] leading-relaxed">
                  {b.sub}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
