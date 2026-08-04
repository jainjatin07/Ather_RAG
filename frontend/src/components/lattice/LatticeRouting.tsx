import React from 'react';

export const LatticeRouting: React.FC = () => {
  return (
    <section className="py-28 bg-[#F2F3F7]" id="routing">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Intro */}
        <div className="max-w-2xl mb-12">
          <div className="eyebrow font-mono text-xs uppercase text-[#2E3597] tracking-widest mb-4">
            LangGraph routing
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-[#12131A]">
            Two ways to answer, one system
          </h2>
          <p className="mt-4 text-base text-[#565A68] font-sans leading-relaxed">
            A classifier node decides, per question, whether the pipeline needs your documents at all — then conditional edges send it down the right path.
          </p>
        </div>

        {/* Branch SVG Diagram */}
        <div className="flex justify-center mb-6">
          <svg width="180" height="46" viewBox="0 0 180 46" fill="none">
            <path d="M90 0V14" stroke="#C7CAD6" strokeWidth="1.6" />
            <path d="M90 14C90 14 90 26 45 26C10 26 10 40 10 46" stroke="#2E3597" strokeWidth="1.6" />
            <path d="M90 14C90 14 90 26 135 26C170 26 170 40 170 46" stroke="#0F7A80" strokeWidth="1.6" />
            <circle cx="90" cy="8" r="5" fill="#12131A" />
          </svg>
        </div>

        {/* Routing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-[#DEE0E8] rounded-3xl overflow-hidden shadow-[0_20px_40px_-24px_rgba(18,19,26,0.18)]">
          
          {/* Document Path */}
          <div className="p-10 border-b md:border-b-0 md:border-r border-[#DEE0E8] space-y-6">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#2E3597] bg-[#EAEBF7] px-3 py-1 rounded-full inline-block">
              Document path
            </span>
            <h3 className="text-2xl font-heading font-semibold text-[#12131A]">
              Grounded in your files
            </h3>
            <p className="text-sm font-sans text-[#565A68] leading-relaxed">
              Used when the question needs something only your documents contain — a clause, a figure, a procedure.
            </p>

            <div className="space-y-3 pt-4 border-t border-[#DEE0E8] font-sans text-sm">
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#2E3597] shrink-0" />
                <span>Guardrail check</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#2E3597] shrink-0" />
                <span>Classify as document query (`RAG`)</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#2E3597] shrink-0" />
                <span>Rewrite as standalone query</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#2E3597] shrink-0" />
                <span>Hybrid retrieval (FAISS + BM25) + rerank</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#2E3597] shrink-0" />
                <span>Answer with grounded sources</span>
              </div>
            </div>
          </div>

          {/* General Path */}
          <div className="p-10 space-y-6">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#0F7A80] bg-[#E4F2F1] px-3 py-1 rounded-full inline-block">
              General path
            </span>
            <h3 className="text-2xl font-heading font-semibold text-[#12131A]">
              Answered directly
            </h3>
            <p className="text-sm font-sans text-[#565A68] leading-relaxed">
              Used when the question is general knowledge, small talk, or doesn't call for a document lookup at all.
            </p>

            <div className="space-y-3 pt-4 border-t border-[#DEE0E8] font-sans text-sm">
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#0F7A80] shrink-0" />
                <span>Guardrail check</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#0F7A80] shrink-0" />
                <span>Classify as general query (`OUT_OF_SCOPE`)</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#0F7A80] shrink-0" />
                <span>Skip document retrieval</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#0F7A80] shrink-0" />
                <span>Answer from Groq LLM model</span>
              </div>
              <div className="flex items-center space-x-3 text-[#12131A]">
                <span className="w-2 h-2 rounded-full bg-[#0F7A80] shrink-0" />
                <span>Thread updated in LangGraph memory</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
