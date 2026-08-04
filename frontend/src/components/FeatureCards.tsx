import React from 'react';
import { GitBranch, Database, GitMerge, Terminal } from 'lucide-react';

export const FeatureCards: React.FC = () => {
  const cards = [
    {
      id: '01',
      title: 'SMART ROUTING',
      desc: 'Every question is automatically routed to the right intelligence source.',
      icon: GitBranch,
      diagram: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 text-center font-mono text-[11px] space-y-2">
          <span className="text-slate-400">Question</span>
          <div className="w-0.5 h-3 bg-purple-400 mx-auto" />
          <span className="text-purple-400 font-bold block">Router</span>
          <div className="flex justify-around text-xs text-slate-300 pt-1">
            <span className="text-cyan-400">↙ RAG</span>
            <span className="text-purple-400">↘ AI</span>
          </div>
        </div>
      )
    },
    {
      id: '02',
      title: 'YOUR KNOWLEDGE',
      desc: 'Upload your own documents and turn them into searchable AI knowledge.',
      icon: Database,
      diagram: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 text-center font-mono text-[11px] space-y-2">
          <span className="text-cyan-300 font-bold block">Document</span>
          <div className="w-0.5 h-3 bg-cyan-400 mx-auto" />
          <div className="flex justify-center space-x-2 text-[10px]">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Node 01</span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Node 02</span>
          </div>
        </div>
      )
    },
    {
      id: '03',
      title: 'HYBRID RETRIEVAL',
      desc: 'Semantic and keyword search work together to retrieve relevant information.',
      icon: GitMerge,
      diagram: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-blue-500/30 text-center font-mono text-[11px] space-y-2">
          <span className="text-slate-400 block">Search Query</span>
          <div className="flex justify-around text-[10px] text-slate-300 pt-1">
            <span className="text-blue-400 font-bold">Semantic</span>
            <span className="text-emerald-400 font-bold">Keyword</span>
          </div>
          <div className="text-[10px] text-cyan-400 font-bold pt-1">→ Candidate Results ←</div>
        </div>
      )
    },
    {
      id: '04',
      title: 'CONVERSATIONAL MEMORY',
      desc: 'Ask natural follow-up questions without repeating the entire context.',
      icon: Terminal,
      diagram: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 text-center font-mono text-[11px] space-y-1">
          <div className="text-slate-400">Turn 1: "Tell me about X"</div>
          <div className="text-emerald-400">Turn 2: "What tools does it use?"</div>
          <div className="text-[10px] text-slate-400 pt-1">Context linked automatically</div>
        </div>
      )
    }
  ];

  return (
    <section className="w-full py-20 px-4 lg:px-12 border-t border-white/10 bg-slate-950/60">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-100">
            Simple outside. Powerful inside.
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Enterprise-grade RAG architecture abstracted into an intuitive experience.
          </p>
        </div>

        {/* 4 Large Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.id}
                className="glass-panel rounded-3xl p-8 border border-white/10 hover:border-cyan-500/40 transition-all backdrop-blur-xl bg-slate-950/70 shadow-2xl space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">
                        {card.title}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-600">CARD {card.id}</span>
                  </div>

                  <p className="text-sm font-sans text-slate-200 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Diagram Illustration */}
                {card.diagram}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
