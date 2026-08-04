import React from 'react';
import { Cpu, ArrowDown } from 'lucide-react';

export const Architecture: React.FC = () => {
  const techPills = [
    'LangGraph',
    'LangChain',
    'FAISS',
    'BM25',
    'Cross Encoder',
    'Mistral Embeddings',
    'Groq',
    'Python'
  ];

  return (
    <section className="w-full py-20 px-4 lg:px-12 border-t border-white/10 bg-slate-950">
      <div className="max-w-4xl mx-auto space-y-12">

        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>FOR TECHNICAL RECRUITERS & ENGINEERS</span>
          </div>
          <h2 className="text-3xl font-heading font-bold text-slate-100">
            Built beyond a basic chatbot.
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Production LangGraph state graph architecture combining dual search and neural reranking.
          </p>
        </div>

        {/* Clean Architecture Diagram Card */}
        <div className="glass-panel rounded-3xl p-8 border border-purple-500/30 font-mono text-xs space-y-6 text-center shadow-2xl backdrop-blur-xl bg-slate-950/80">
          
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-cyan-400 text-cyan-300 inline-block font-bold">
            USER QUERY
          </div>

          <ArrowDown className="w-4 h-4 text-slate-500 mx-auto" />

          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-emerald-500 text-emerald-300 inline-block font-bold">
            INPUT GUARDRAIL
          </div>

          <ArrowDown className="w-4 h-4 text-slate-500 mx-auto" />

          <div className="px-4 py-2 rounded-xl bg-purple-950/80 border border-purple-400 text-purple-300 inline-block font-bold shadow-lg shadow-purple-500/20">
            AI ROUTER (LANGGRAPH)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-left">
            <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 space-y-2">
              <span className="font-bold text-cyan-400 block">RAG PATH</span>
              <p className="text-[11px] text-slate-300">
                Hybrid Search (FAISS + BM25) → Cross-Encoder Neural Reranker → Dynamic Context Builder → Groq LLM
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 space-y-2">
              <span className="font-bold text-purple-400 block">GENERAL LLM PATH</span>
              <p className="text-[11px] text-slate-300">
                Direct LLM Knowledge Generation with Conversation Memory checkpoint.
              </p>
            </div>
          </div>

          <ArrowDown className="w-4 h-4 text-slate-500 mx-auto" />

          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-slate-200 inline-block font-bold">
            CONTEXTUAL RESPONSE
          </div>
        </div>

        {/* Technology Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {techPills.map((pill, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-slate-300 shadow-md"
            >
              {pill}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
};
