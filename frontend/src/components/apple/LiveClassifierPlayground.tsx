import React from 'react';
import { Sparkles, BookOpen, ShieldAlert, ShieldCheck, GitBranch } from 'lucide-react';
import type { ChatMessage } from '../../types/rag';

interface LiveClassifierPlaygroundProps {
  messages: ChatMessage[];
  isExecuting: boolean;
}

export const LiveClassifierPlayground: React.FC<LiveClassifierPlaygroundProps> = ({
  messages,
  isExecuting
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto glass-panel rounded-3xl p-6 border border-white/10 backdrop-blur-3xl bg-slate-950/80 shadow-2xl flex flex-col justify-between h-[540px] relative">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-white font-bold font-heading">Classifier Node Decision Playground</span>
        </div>
        <div className="flex items-center space-x-2 text-[10px] text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>LANGGRAPH ACTIVE</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 font-mono text-xs my-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[88%] p-4 rounded-2xl space-y-3 ${
                msg.sender === 'user'
                  ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-100 rounded-tr-none shadow-lg shadow-cyan-500/10'
                  : msg.route === 'BLOCKED'
                  ? 'bg-red-950/70 border border-red-500/40 text-red-200 rounded-tl-none'
                  : 'bg-slate-900/90 border border-white/10 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between text-[10px] opacity-80 border-b border-white/10 pb-1.5 gap-2">
                <span className="font-bold">{msg.sender === 'user' ? 'YOU' : 'HYBRID AI ASSISTANT'}</span>
                
                {msg.route && (
                  <div className="flex items-center space-x-1.5">
                    {msg.guardrailStatus && (
                      <span className={`px-2 py-0.5 rounded font-bold flex items-center space-x-1 ${
                        msg.guardrailStatus === 'BLOCK'
                          ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}>
                        {msg.guardrailStatus === 'BLOCK' ? <ShieldAlert className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                        <span>GUARDRAIL: {msg.guardrailStatus}</span>
                      </span>
                    )}

                    <span className={`px-2 py-0.5 rounded font-bold flex items-center space-x-1 ${
                      msg.route === 'RAG'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : msg.route === 'BLOCKED'
                        ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                        : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    }`}>
                      <GitBranch className="w-3 h-3" />
                      <span>ROUTED: {msg.route === 'RAG' ? 'DOCUMENT KNOWLEDGE (RAG)' : msg.route === 'BLOCKED' ? 'SECURITY BLOCK' : 'GENERAL LLM KNOWLEDGE'}</span>
                    </span>
                  </div>
                )}
              </div>

              {msg.rewrittenQuery && (
                <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-[10px] text-cyan-300 space-y-0.5 font-mono">
                  <span className="text-slate-400 font-bold block">STANDALONE REWRITTEN SEARCH QUERY (`rag_node`):</span>
                  <p className="italic">"{msg.rewrittenQuery}"</p>
                </div>
              )}

              <p className="whitespace-pre-wrap leading-relaxed font-sans text-xs text-slate-200">{msg.text}</p>

              {msg.sources && msg.sources.length > 0 && (
                <div className="pt-2 border-t border-white/10 space-y-1 font-mono text-[10px]">
                  <span className="text-cyan-400 font-bold flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>GROUNDED SOURCES:</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.sources.map((src) => (
                      <span key={src.id} className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                        {src.sourceDoc} (Pg {src.page})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isExecuting && (
          <div className="flex justify-start">
            <div className="p-4 rounded-2xl bg-slate-900 border border-white/10 text-cyan-300 text-xs font-mono flex items-center space-x-2 animate-pulse">
              <GitBranch className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>Classifier Node evaluating intent (RAG vs General LLM)...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
