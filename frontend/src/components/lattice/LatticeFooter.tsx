import React from 'react';

export const LatticeFooter: React.FC = () => {
  return (
    <footer className="border-t border-[#DEE0E8] bg-[#FAFAFB] py-12 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DEE0E8]">
          
          {/* Brand Info (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center space-x-2.5 font-heading font-bold text-xl text-[#12131A]">
              <svg className="w-6 h-6 shrink-0" viewBox="0 0 26 26" fill="none">
                <path d="M13 1L24 7V19L13 25L2 19V7L13 1Z" stroke="#2E3597" strokeWidth="1.6" />
                <path d="M13 1V13M13 13L24 7M13 13L2 7M13 13V25" stroke="#0F7A80" strokeWidth="1.2" />
              </svg>
              <span>Ather RAG</span>
            </div>
            <p className="text-xs text-[#565A68] leading-relaxed max-w-sm">
              Production Conversational Hybrid RAG System engineered with LangGraph agentic state graphs, FAISS vector search, BM25 lexical indexing, and Groq-hosted LLMs.
            </p>
          </div>

          {/* Architecture Graph Nodes (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#2E3597]">LangGraph Graph Nodes</div>
            <ul className="space-y-1.5 text-xs text-[#565A68] font-mono">
              <li>• input_guardrail_node</li>
              <li>• classifier_node</li>
              <li>• rag_retrieval_node</li>
              <li>• out_of_scope_node</li>
              <li>• response_formatter_node</li>
            </ul>
          </div>

          {/* Core Engine Stack (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F7A80]">Engine Tech Stack</div>
            <ul className="space-y-1.5 text-xs text-[#565A68] font-mono">
              <li>• FAISS (IndexFlatIP 1024D)</li>
              <li>• BM25 (Sparse Okapi Lexical)</li>
              <li>• Cross-Encoder Reranker</li>
              <li>• Mistral Embeddings</li>
              <li>• Groq LLM Inference</li>
            </ul>
          </div>

          {/* System Status (2 Cols) */}
          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#12131A]">Backend Status</div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono text-emerald-700 font-semibold">FastAPI Online</span>
            </div>
            <p className="text-[11px] text-[#8B8F9E] font-mono">Port 8000 Active</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-[#8B8F9E] gap-4">
          <span>© 2026 Ather RAG. Architected & Developed by Jatin Jain.</span>
          <span className="font-mono">Zero Hallucination • Grounded Citation System</span>
        </div>

      </div>
    </footer>
  );
};
