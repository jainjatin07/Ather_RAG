import React from 'react';

export const LatticePipeline: React.FC = () => {
  const stages = [
    {
      num: '01',
      label: 'Ingest',
      title: 'Files in, structure attached',
      desc: 'Documents are loaded and cleaned of formatting noise, then tagged with filename, type, page, and document ID.',
      chips: ['Upload', 'Load', 'Clean', 'Tag metadata'],
    },
    {
      num: '02',
      label: 'Structure',
      title: 'Split, then encoded',
      desc: 'Long documents are broken into overlapping passages by a recursive chunker, and each passage becomes a semantic vector.',
      chips: ['Recursive chunking', 'Embedding'],
    },
    {
      num: '03',
      label: 'Index',
      title: 'Indexed & Updated Incrementally',
      desc: 'Chunks go into FAISS & BM25 indexes. New uploads add vectors incrementally without re-embedding; deletions selectively purge only target document vectors.',
      chips: ['FAISS — semantic', 'BM25 — lexical', 'Incremental add', 'Selective purge'],
    },
    {
      num: '04',
      label: 'Understand',
      title: 'Read in context',
      desc: "A question passes an input guardrail, is read against prior turns, classified, and — if it's a document question — rewritten as a standalone query.",
      chips: ['Guardrail', 'Context', 'Classify', 'Rewrite', 'Route'],
    },
    {
      num: '05',
      label: 'Retrieve',
      title: 'Searched, then ranked',
      desc: 'Semantic and lexical results are pooled into candidates, scored by a cross-encoder against the question, and trimmed to the top context.',
      chips: ['Hybrid search', 'Collect candidates', 'Rerank', 'Select context'],
    },
    {
      num: '06',
      label: 'Respond',
      title: 'Answered, and remembered',
      desc: 'The model answers from the selected passages — or general knowledge, when no document applies — and the thread is kept so follow-ups resolve correctly.',
      chips: ['Generate answer', 'Conversational memory'],
    },
  ];

  return (
    <section className="bg-[#FAFAFB] border-y border-[#DEE0E8] py-28 relative" id="pipeline">
      
      {/* Intro Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="eyebrow font-mono text-xs uppercase text-[#2E3597] tracking-widest mb-4">
          The pipeline
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-[#12131A]">
          How an answer gets made
        </h2>
        <p className="mt-4 text-base text-[#565A68] max-w-xl font-sans leading-relaxed">
          Every question moves through six stages — from raw file to grounded reply. Walk through the line.
        </p>
      </div>

      {/* Cards Scroll Track */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 overflow-x-auto pb-8 scrollbar-none">
        <div className="flex space-x-6 min-w-max">
          {stages.map((stg) => (
            <article
              key={stg.num}
              className="group w-80 shrink-0 bg-white border border-[#DEE0E8] rounded-3xl p-8 shadow-[0_20px_40px_-24px_rgba(18,19,26,0.18)] hover:shadow-[0_30px_60px_-24px_rgba(18,19,26,0.24)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Stage Large Watermark Number */}
              <div className="absolute top-3 right-5 font-heading font-bold text-7xl text-[#F2F3F7] select-none pointer-events-none stroke-line">
                {stg.num}
              </div>

              <div className="font-mono text-xs uppercase tracking-widest text-[#0F7A80] font-bold mb-3 relative z-10">
                {stg.label}
              </div>

              <h3 className="text-xl font-heading font-semibold text-[#12131A] relative z-10 mb-3">
                {stg.title}
              </h3>

              <p className="text-sm font-sans text-[#565A68] leading-relaxed relative z-10 mb-6">
                {stg.desc}
              </p>

              {/* Chips */}
              <div className="flex flex-wrap gap-1.5 relative z-10">
                {stg.chips.map((chip, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[11px] text-[#2E3597] bg-[#EAEBF7] rounded-md px-2.5 py-1"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              {/* Hover Line Accent */}
              <div className="absolute left-8 right-8 bottom-0 h-1 bg-[#2E3597] rounded-t-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </article>
          ))}
        </div>
      </div>

    </section>
  );
};
