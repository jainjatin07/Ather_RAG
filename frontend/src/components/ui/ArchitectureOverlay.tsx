import React from 'react';
import { useSystem } from '../../store/systemStore';
import { X, Layers } from 'lucide-react';

interface ArchitectureOverlayProps {
  onClose: () => void;
}

export const ArchitectureOverlay: React.FC<ArchitectureOverlayProps> = ({ onClose }) => {
  const { setStageIndex } = useSystem();

  const flowNodes = [
    { label: '01. UPLOAD KNOWLEDGE', targetIdx: 1, type: 'ingest' },
    { label: '02. DOCUMENT CLEANING & METADATA', targetIdx: 1, type: 'ingest' },
    { label: '03. RECURSIVE CHUNKING (1600 / 300)', targetIdx: 2, type: 'chunk' },
    { label: '04. MISTRAL EMBEDDINGS (1024 DIMS)', targetIdx: 2, type: 'chunk' },
    { label: '05. FAISS VECTOR + BM25 KEYWORD DUAL INDEX', targetIdx: 3, type: 'index' },
    { label: '06. USER QUERY TRANSMISSION', targetIdx: 4, type: 'query' },
    { label: '07. INPUT SECURITY GUARDRAIL (VALIDATE)', targetIdx: 5, type: 'guardrail' },
    { label: '08. LANGGRAPH ROUTER CLASSIFIER', targetIdx: 6, type: 'router' },
    { label: '09A. RAG DUAL STREAM RETRIEVAL', targetIdx: 8, type: 'rag' },
    { label: '09B. GENERAL LLM REASONING PATH', targetIdx: 7, type: 'general' },
    { label: '10. CROSS-ENCODER RERANKER (MS-MARCO)', targetIdx: 9, type: 'rerank' },
    { label: '11. DYNAMIC CONTEXT BUILDER', targetIdx: 10, type: 'context' },
    { label: '12. CONTEXT-AWARE GROQ LLM GENERATION', targetIdx: 11, type: 'llm' },
    { label: '13. GROUNDED CHAT ANSWER + CITATIONS', targetIdx: 12, type: 'chat' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl flex flex-col justify-between p-6 lg:p-12 font-mono text-xs text-slate-100 animate-fadeIn">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-white">SYSTEM ARCHITECTURE MAP</h2>
            <p className="text-[10px] text-slate-400">Click any component to focus its spatial 3D location</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2.5 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-slate-400 hover:text-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto my-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pr-2">
        {flowNodes.map((node, i) => (
          <button
            key={i}
            onClick={() => { setStageIndex(node.targetIdx); onClose(); }}
            className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-cyan-400 text-left transition-all group hover:scale-[1.02] shadow-xl flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-cyan-400 font-bold">NODE {i + 1}</span>
              <span className="px-2 py-0.5 rounded bg-black/40 text-slate-400 group-hover:text-cyan-300">
                FOCUS 3D →
              </span>
            </div>
            <h3 className="text-xs font-bold text-slate-200 group-hover:text-white font-mono leading-relaxed">
              {node.label}
            </h3>
          </button>
        ))}
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-400">
        <span>LangGraph State Graph Machine • FAISS • BM25 • Cross-Encoder</span>
        <span className="text-cyan-400">100% Fully Functional API Service Layer</span>
      </div>
    </div>
  );
};
