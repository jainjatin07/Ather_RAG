import React, { useState } from 'react';
import { GitBranch, FileText, Sparkles, Play } from 'lucide-react';
import type { QueryRoute } from '../../types/rag';

interface InteractiveClassifierDemoProps {
  onTestRoute?: (route: QueryRoute) => void;
}

export const InteractiveClassifierDemo: React.FC<InteractiveClassifierDemoProps> = ({
  onTestRoute
}) => {
  const [queryInput, setQueryInput] = useState<string>("What projects are listed in his portfolio?");
  const [classifiedRoute, setClassifiedRoute] = useState<QueryRoute>('RAG');

  const presetQueries = [
    { label: '🔎 Document Query: "What projects are listed in his portfolio?"', query: "What projects are listed in his portfolio?", route: 'RAG' as QueryRoute },
    { label: '🔎 Conversational Follow-up: "What tools did he use for that project?"', query: "What tools did he use for that project?", route: 'RAG' as QueryRoute },
    { label: '🌐 General AI Query: "What is machine learning?"', query: "What is machine learning?", route: 'OUT_OF_SCOPE' as QueryRoute },
    { label: '🌐 General AI Query: "Explain python list comprehensions."', query: "Explain python list comprehensions.", route: 'OUT_OF_SCOPE' as QueryRoute },
  ];

  const handleTestClassifier = (query: string, explicitRoute?: QueryRoute) => {
    setQueryInput(query);
    let route: QueryRoute = 'RAG';
    const lower = query.toLowerCase();

    if (explicitRoute) {
      route = explicitRoute;
    } else if (lower.includes('machine learning') || lower.includes('python') || lower.includes('world cup') || lower.includes('capital')) {
      route = 'OUT_OF_SCOPE';
    }

    setClassifiedRoute(route);
    if (onTestRoute) onTestRoute(route);
  };

  return (
    <div className="glass-panel rounded-3xl p-8 border border-white/10 backdrop-blur-2xl bg-slate-950/80 space-y-6 shadow-2xl">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-purple-400 font-bold uppercase">STAGE 04 — STATE NODE</span>
            <h3 className="text-lg font-heading font-bold text-white">LLM Intent Classifier (`classifier_node`)</h3>
          </div>
        </div>

        <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 text-slate-300">
          State field: `query_type`
        </span>
      </div>

      <p className="text-xs font-sans text-slate-300 leading-relaxed">
        The classifier evaluates the user query together with past multi-turn conversation history. It determines whether the request requires document knowledge (`RAG`) or general AI knowledge (`OUT_OF_SCOPE`).
      </p>

      {/* Preset Queries */}
      <div className="space-y-2 font-mono text-xs">
        <span className="text-[10px] text-slate-400 font-bold uppercase">TEST ROUTING QUERY PRESETS:</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {presetQueries.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleTestClassifier(p.query, p.route)}
              className="p-3 rounded-xl bg-slate-900/80 border border-white/10 hover:border-purple-500/40 text-left transition-all text-[11px] text-slate-200 hover:text-white"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Custom Query Input Box */}
      <div className="space-y-3 pt-2 font-mono text-xs">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Type any question to test LLM classification..."
            className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 font-mono"
          />
          <button
            onClick={() => handleTestClassifier(queryInput)}
            className="px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all flex items-center space-x-1.5 shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Classify Query</span>
          </button>
        </div>
      </div>

      {/* Routing Result Card */}
      <div className={`p-4 rounded-2xl border transition-all font-mono text-xs flex items-center justify-between ${
        classifiedRoute === 'RAG'
          ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200 shadow-xl shadow-cyan-500/10'
          : 'bg-purple-950/60 border-purple-400 text-purple-200 shadow-xl shadow-purple-500/10'
      }`}>
        <div className="flex items-center space-x-3">
          {classifiedRoute === 'RAG' ? (
            <FileText className="w-6 h-6 text-cyan-400" />
          ) : (
            <Sparkles className="w-6 h-6 text-purple-400" />
          )}
          <div>
            <div className="font-bold text-sm">CLASSIFIED ROUTE: {classifiedRoute}</div>
            <div className="text-[10px] text-slate-300">
              {classifiedRoute === 'RAG'
                ? 'Triggers `rag_node` → Enriched Query Rewriter → FAISS + BM25 Retrieval'
                : 'Triggers `out_of_scope_node` → General LLM Knowledge Response'}
            </div>
          </div>
        </div>

        <span className={`px-3 py-1 rounded-xl text-xs font-bold ${
          classifiedRoute === 'RAG' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
        }`}>
          {classifiedRoute === 'RAG' ? 'DOCUMENT GROUNDED' : 'GENERAL LLM'}
        </span>
      </div>

    </div>
  );
};
