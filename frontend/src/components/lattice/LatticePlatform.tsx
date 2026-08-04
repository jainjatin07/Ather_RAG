import React from 'react';
import { Shield, Layers, Filter, MessageSquare } from 'lucide-react';

export const LatticePlatform: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Input guardrails',
      desc: 'Every question is screened before it reaches retrieval, so unsafe or prompt injection attacks never make it into the pipeline.',
    },
    {
      icon: Layers,
      title: 'Hybrid retrieval',
      desc: 'FAISS handles dense 1024-dim meaning, BM25 handles exact terms — together they catch what either would miss on its own.',
    },
    {
      icon: Filter,
      title: 'Cross-encoder reranking',
      desc: 'Candidates are re-scored pairwise against the question, so the passages at the top are the ones actually worth reading.',
    },
    {
      icon: MessageSquare,
      title: 'Conversational memory',
      desc: 'A LangGraph MemorySaver checkpoint keeps the thread, so "what about the second project" resolves correctly.',
    },
  ];

  return (
    <section className="bg-[#FAFAFB] border-t border-[#DEE0E8] py-28" id="platform">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        
        <div className="max-w-2xl">
          <div className="eyebrow font-mono text-xs uppercase text-[#2E3597] tracking-widest mb-4">
            Under the hood
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-[#12131A]">
            What keeps answers accurate
          </h2>
          <p className="mt-4 text-base text-[#565A68] font-sans leading-relaxed">
            Four mechanisms run quietly on every question, whichever path it takes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f, idx) => {
            const IconComp = f.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#DEE0E8] rounded-2xl p-8 shadow-[0_20px_40px_-24px_rgba(18,19,26,0.18)] hover:shadow-[0_30px_60px_-24px_rgba(18,19,26,0.24)] transition-all duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EAEBF7] flex items-center justify-center text-[#2E3597]">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-[#12131A]">
                  {f.title}
                </h3>
                <p className="text-sm font-sans text-[#565A68] leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
