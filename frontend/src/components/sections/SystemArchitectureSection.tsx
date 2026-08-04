import React from 'react';
import { Layers, ShieldCheck, FolderTree, GitBranch, Database, Sparkles, Terminal, HardDrive, Mic, Cpu } from 'lucide-react';
import type { ViewMode } from '../../types/rag';

interface SystemArchitectureSectionProps {
  viewMode: ViewMode;
}

export const SystemArchitectureSection: React.FC<SystemArchitectureSectionProps> = () => {
  const techStackGrouped = [
    { category: 'ORCHESTRATION', items: [{ name: 'LangGraph', role: 'State graph agent routing' }, { name: 'LangChain', role: 'Document abstraction & chain pipelines' }] },
    { category: 'RETRIEVAL', items: [{ name: 'FAISS', role: 'Dense vector similarity search' }, { name: 'BM25', role: 'Lexical keyword inverted index search' }] },
    { category: 'EMBEDDINGS', items: [{ name: 'Mistral Embeddings', role: '1024-dimensional dense semantic vector encoding' }] },
    { category: 'RERANKING', items: [{ name: 'Cross-Encoder', role: 'ms-marco-MiniLM-L-6-v2 neural relevance model' }] },
    { category: 'GENERATION', items: [{ name: 'Groq LLM', role: 'Ultra-low latency inference engine' }] },
    { category: 'MEMORY', items: [{ name: 'MemorySaver', role: 'LangGraph thread checkpoint state memory' }] },
    { category: 'INTERACTION', items: [{ name: 'Web Speech STT', role: 'Browser-native speech-to-text multimodal layer' }] },
    { category: 'LANGUAGE', items: [{ name: 'Python 3.11+', role: 'Backend agent core implementation' }] },
  ];

  const capabilities = [
    { title: 'Hybrid Search', desc: 'Combines semantic FAISS vector search and lexical BM25 keyword matching for optimal recall.', icon: GitBranch, color: 'text-cyan-400 border-cyan-500/30' },
    { title: 'Neural Reranking', desc: 'Uses a Cross-Encoder model to re-evaluate candidate chunks jointly with the user query before generation.', icon: Sparkles, color: 'text-purple-400 border-purple-500/30' },
    { title: 'Conversational Memory', desc: 'Maintains multi-turn context per thread ID using LangGraph checkpoint MemorySaver state.', icon: Terminal, color: 'text-emerald-400 border-emerald-500/30' },
    { title: 'Contextual Query Rewriting', desc: 'Transforms ambiguous follow-up questions into standalone search queries using conversation context.', icon: Cpu, color: 'text-amber-400 border-amber-500/30' },
    { title: 'Intelligent LLM Routing', desc: 'Dynamically routes queries between document RAG and general LLM knowledge paths based on intent.', icon: GitBranch, color: 'text-blue-400 border-blue-500/30' },
    { title: 'Input Guardrails', desc: 'Validates input messages against prompt injection and secret extraction before execution.', icon: ShieldCheck, color: 'text-red-400 border-red-500/30' },
    { title: 'Metadata-Aware Retrieval', desc: 'Attaches 11 origin fields (source, page, doc ID, chunk ID, hash) to ensure strict source citations.', icon: Database, color: 'text-indigo-400 border-indigo-500/30' },
    { title: 'Persistent Indexing', desc: 'Stores FAISS and BM25 indexes to disk for instant startup reloading without reprocessing docs.', icon: HardDrive, color: 'text-cyan-400 border-cyan-500/30' },
    { title: 'Grounded Generation', desc: 'Enforces strict context grounding in LLM system prompt to prevent hallucinations.', icon: ShieldCheck, color: 'text-emerald-400 border-emerald-500/30' },
    { title: 'General LLM Fallback', desc: 'Bypasses vector databases for general knowledge questions while preserving conversation memory.', icon: Cpu, color: 'text-purple-400 border-purple-500/30' },
    { title: 'Voice Interaction', desc: 'Supports spoken queries via integrated Speech-to-Text input into the LangGraph workflow.', icon: Mic, color: 'text-amber-400 border-amber-500/30' },
    { title: 'Modular Architecture', desc: 'Decouples ingestion, chunking, embeddings, indexing, retrieval, reranking, generation, and orchestration.', icon: Layers, color: 'text-cyan-400 border-cyan-500/30' },
  ];

  const projectTree = `RAG_Portfolio/
├── data/                    # Ingested PDF/DOCX/TXT documents
├── ingestion/               # Document loaders, cleaners, and metadata enrichers
├── chunking/                # Recursive document splitter configuration
├── embeddings/              # Mistral embedding model wrappers
├── indexing/                # FAISS vector store & BM25 index builders
├── retrieval/               # Hybrid retriever & Cross-Encoder reranker
├── generation/              # Dynamic context builder module
├── llm/                     # Groq LLM integration
├── graph/                   # LangGraph state graph nodes & state definitions
├── prompts/                 # System prompt templates
├── vectorstore/             # Persisted FAISS index files
├── bm25_store/              # Persisted BM25 store files
├── build_index.py           # Offline indexing execution script
├── agent.py                 # LangGraph state machine agent
└── server.py                # FastAPI REST server with /api/chat`;

  return (
    <section id="capabilities" className="w-full py-16 px-4 lg:px-12 border-t border-white/10 bg-slate-950/80">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>TECHNOLOGY ARCHITECTURE & CAPABILITIES — SECTIONS 26, 27 & 28</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white">
            System Stack & Key Capabilities
          </h2>
          <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
            A production-oriented Conversational Hybrid RAG assistant built with clean separation of concerns across document processing, dual indexing, neural reranking, state orchestration, and multimodal interaction.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 26</span>
              <h3 className="text-xl font-heading font-bold text-white">Technology Stack by Responsibility</h3>
            </div>
            <span className="text-xs font-mono text-slate-400">Hover for component role</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {techStackGrouped.map((grp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3">
                <span className="text-[10px] font-mono font-bold text-cyan-400 tracking-wider block">
                  {grp.category}
                </span>
                <div className="space-y-2 font-mono text-xs">
                  {grp.items.map((it, i) => (
                    <div key={i} className="group p-2 rounded-lg bg-slate-950 border border-white/5 hover:border-cyan-500/40 transition-all">
                      <div className="text-slate-200 font-bold group-hover:text-cyan-300 transition-colors">
                        {it.name}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{it.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 27</span>
            <h3 className="text-2xl font-heading font-bold text-white">Key Enterprise Capabilities</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, idx) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel rounded-2xl p-5 border border-white/10 hover:border-cyan-500/40 transition-all space-y-3"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-xl bg-slate-900 border ${cap.color}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-heading font-bold text-white">{cap.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-3">
              <FolderTree className="w-5 h-5 text-cyan-400" />
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 28 — UNDER THE HOOD</span>
                <h3 className="text-xl font-heading font-bold text-white">Project Directory Architecture</h3>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">d:\RAG_Portfolio</span>
          </div>

          <div className="p-5 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs text-cyan-300 overflow-x-auto">
            <pre className="leading-relaxed">{projectTree}</pre>
          </div>
        </div>

      </div>
    </section>
  );
};
