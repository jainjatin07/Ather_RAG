import React, { useState } from 'react';
import { GitBranch, Database, ShieldCheck, Terminal, ArrowUpRight, Sparkles } from 'lucide-react';

export const StackedFeatureCards: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = [
    {
      id: 1,
      title: 'LLM Intent Classifier Router',
      tag: 'classifier_node',
      badge: 'SMART ROUTER',
      desc: 'Evaluates multi-turn conversation intent to automatically choose between your private document knowledge base (RAG) and general world knowledge.',
      icon: GitBranch,
      accent: 'from-cyan-500/20 via-sky-500/10 to-transparent',
      borderColor: 'border-cyan-500/30',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      detail: (
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/30 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] text-cyan-400 font-bold">
            <span>INTENT DECISION ENGINE</span>
            <span>`query_type`</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
            <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-bold">
              RAG NODE<br /><span className="text-[9px] text-slate-400">Document Grounded</span>
            </div>
            <div className="p-2 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-300 font-bold">
              GENERAL LLM<br /><span className="text-[9px] text-slate-400">World Knowledge</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Hybrid Vector & Lexical Search',
      tag: 'hybrid_retriever',
      badge: 'DUAL INDEX',
      desc: 'Merges dense FAISS vector embeddings (1024 dims) with sparse BM25 keyword frequency index for zero-hallucination accuracy.',
      icon: Database,
      accent: 'from-purple-500/20 via-indigo-500/10 to-transparent',
      borderColor: 'border-purple-500/30',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      detail: (
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-purple-500/30 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] text-purple-400 font-bold">
            <span>RETRIEVAL DUAL STORE</span>
            <span>TOP_K = 20</span>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-300">
            <span>FAISS Semantic: <code className="text-cyan-300">IndexFlatIP</code></span>
            <span>BM25 Keyword: <code className="text-emerald-300">BM25Okapi</code></span>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Input Security Guardrail',
      tag: 'input_guardrail_node',
      badge: 'SECURITY SHIELD',
      desc: 'Evaluates incoming queries to block prompt injection attacks, credential extraction, and system prompt override attempts.',
      icon: ShieldCheck,
      accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      borderColor: 'border-emerald-500/30',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      detail: (
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/30 font-mono text-xs space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-emerald-400 font-bold">
            <span>SECURITY FILTER</span>
            <span>`guardrail_status`</span>
          </div>
          <div className="flex justify-between text-[10px] text-slate-300">
            <span className="text-emerald-400">ALLOW: Valid Queries</span>
            <span className="text-red-400">BLOCK: Injection Attacks</span>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: 'Multi-Turn Conversational Memory',
      tag: 'MemorySaver',
      badge: 'LANGGRAPH MEMORY',
      desc: 'Maintains state history across multi-turn sessions, resolving pronouns like "he", "his", "that project" automatically.',
      icon: Terminal,
      accent: 'from-blue-500/20 via-sky-500/10 to-transparent',
      borderColor: 'border-blue-500/30',
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
      detail: (
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-blue-500/30 font-mono text-xs space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-blue-400 font-bold">
            <span>THREAD CHECKPOINT</span>
            <span>`thread-id: chat-1`</span>
          </div>
          <p className="text-[10px] text-slate-400">
            Query Rewriter resolves pronouns and context from previous turns.
          </p>
        </div>
      )
    }
  ];

  return (
    <section className="w-full py-20 px-4 lg:px-12 bg-slate-950/90 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-16">
        
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>APPLE-STYLE STACKED ARCHITECTURE CARDS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Sophisticated Architecture.<br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Effortless Experience.
            </span>
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto font-sans leading-relaxed">
            Hover over any stacked feature card to explore the underlying LangGraph state machine components.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {cards.map((c) => {
            const IconComp = c.icon;
            const isHovered = hoveredCard === c.id;

            return (
              <div
                key={c.id}
                onMouseEnter={() => setHoveredCard(c.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group rounded-3xl p-8 border backdrop-blur-2xl transition-all duration-500 cursor-pointer relative overflow-hidden shadow-2xl flex flex-col justify-between space-y-6 ${
                  isHovered
                    ? `${c.borderColor} bg-slate-900/90 -translate-y-2 scale-[1.02] shadow-cyan-500/10`
                    : 'border-white/10 bg-slate-950/70 hover:border-white/20'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${c.accent} opacity-30 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none`} />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${c.badgeColor}`}>
                          {c.badge}
                        </span>
                        <h3 className="text-xl font-heading font-bold text-white mt-1">
                          {c.title}
                        </h3>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <p className="text-xs font-sans text-slate-300 leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="relative z-10">
                  {c.detail}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
