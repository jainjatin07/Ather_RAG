import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { InteractiveScrollScene } from '../three/InteractiveScrollScene';
import { DocumentUploader } from './DocumentUploader';
import { InteractiveGuardrailDemo } from './InteractiveGuardrailDemo';
import { InteractiveClassifierDemo } from './InteractiveClassifierDemo';
import { FullChatStudio } from './FullChatStudio';
import type { PipelineStage, GuardrailStatus, QueryRoute, UploadedDocument, ChatMessage } from '../../types/rag';
import { RagApiService } from '../../lib/api';
import { Database, Sparkles, Terminal, BookOpen } from 'lucide-react';

export const Interactive3DStory: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<PipelineStage>('HERO');
  const [guardrailStatus, setGuardrailStatus] = useState<GuardrailStatus>('ALLOW');
  const [classifierRoute, setClassifierRoute] = useState<QueryRoute>('RAG');
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [threadId] = useState<string>(`thread-${Date.now()}`);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: "Hello! I am your Conversational Hybrid RAG Assistant. Ask any question about your documents or test the security guardrails!",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  const stages: Array<{ id: PipelineStage; label: string; number: string }> = [
    { id: 'HERO', label: 'Overview', number: '01' },
    { id: 'INGEST', label: '3D Ingestion', number: '02' },
    { id: 'GUARDRAIL', label: 'Guardrail Node', number: '03' },
    { id: 'CLASSIFIER', label: 'Classifier Node', number: '04' },
    { id: 'HYBRID_RETRIEVAL', label: 'Hybrid Retrieval', number: '05' },
    { id: 'CHAT', label: 'Live Chat Studio', number: '06' },
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isExecuting) return;

    setIsExecuting(true);
    const userMsgId = `msg-${Date.now()}`;
    setMessages(prev => [...prev, { id: userMsgId, sender: 'user', text, timestamp: new Date().toLocaleTimeString() }]);

    try {
      const res = await RagApiService.sendChatQuery(text, threadId);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: res.reply,
        route: res.query_type,
        rewrittenQuery: res.rewritten_query || (res.query_type === 'RAG' ? `Standalone Search: ${text}` : undefined),
        sources: res.sources,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsExecuting(false);
    } catch (err) {
      setIsExecuting(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen text-slate-100 bg-[#05070d]">
      
      {/* Fixed 3D Canvas Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <InteractiveScrollScene
            currentStage={currentStage}
            guardrailTestStatus={guardrailStatus}
            classifierTestRoute={classifierRoute}
          />
        </Canvas>
      </div>

      {/* Sticky Step Controller Bar */}
      <div className="sticky top-16 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-white/10 px-4 lg:px-12 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between overflow-x-auto">
          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider hidden sm:block">
            LANGGRAPH STATE MACHINE STORYBOARD:
          </span>

          <div className="flex items-center space-x-2 font-mono text-xs">
            {stages.map((st) => (
              <button
                key={st.id}
                onClick={() => setCurrentStage(st.id)}
                className={`px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  currentStage === st.id
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900/80 text-slate-400 border-white/5 hover:text-slate-200'
                }`}
              >
                <span className="text-[10px] text-cyan-400 font-bold">{st.number}</span>
                <span>{st.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable Stage Content Overlay */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-12 py-12 space-y-24">
        
        {/* STAGE 01: HERO OVERVIEW */}
        {currentStage === 'HERO' && (
          <div className="min-h-[75vh] flex flex-col justify-center items-center text-center space-y-8 animate-fadeIn">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-950/80 border border-cyan-500/30 backdrop-blur-md text-xs font-mono text-cyan-300">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>PRODUCTION CONVERSATIONAL HYBRID RAG ARCHITECTURE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight">
              An Interactive AI Lab for<br />
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                LangGraph State Machines
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              Explore how incoming questions flow through input security guardrails, LLM intent classifiers, enriched query rewriters, dual FAISS + BM25 retrievers, and grounded LLM response generators.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setCurrentStage('INGEST')}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center space-x-2"
              >
                <Database className="w-4 h-4" />
                <span>Start 3D Scroll Journey</span>
              </button>
              <button
                onClick={() => setCurrentStage('CHAT')}
                className="px-8 py-4 rounded-2xl bg-slate-950/90 border border-white/10 hover:border-cyan-500/40 text-slate-200 font-semibold text-sm transition-all backdrop-blur-md flex items-center space-x-2"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Launch Live Chat Studio</span>
              </button>
            </div>
          </div>
        )}

        {/* STAGE 02: 3D DOCUMENT INGESTION */}
        {currentStage === 'INGEST' && (
          <div className="space-y-8 animate-fadeIn">
            <DocumentUploader onUploadComplete={(doc) => setDocuments(prev => [doc, ...prev])} />
          </div>
        )}

        {/* STAGE 03: INPUT GUARDRAIL NODE */}
        {currentStage === 'GUARDRAIL' && (
          <div className="space-y-8 animate-fadeIn">
            <InteractiveGuardrailDemo onTestGuardrail={(status) => setGuardrailStatus(status)} />
          </div>
        )}

        {/* STAGE 04: LLM CLASSIFIER ROUTER NODE */}
        {currentStage === 'CLASSIFIER' && (
          <div className="space-y-8 animate-fadeIn">
            <InteractiveClassifierDemo onTestRoute={(route) => setClassifierRoute(route)} />
          </div>
        )}

        {/* STAGE 05: HYBRID RETRIEVAL */}
        {currentStage === 'HYBRID_RETRIEVAL' && (
          <div className="glass-panel rounded-3xl p-8 border border-white/10 backdrop-blur-2xl bg-slate-950/80 space-y-6 shadow-2xl animate-fadeIn">
            <div className="flex items-center space-x-3 border-b border-white/10 pb-4">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-cyan-400 font-bold uppercase">STAGE 05 — STATE NODE</span>
                <h3 className="text-xl font-heading font-bold text-white">Standalone Query Rewriter & Hybrid Retriever (`rag_node`)</h3>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              When routed to `RAG`, the standalone query engine resolves pronouns and follow-up context. The rewritten query then searches both dense **FAISS vector embeddings** (1024 dims) and sparse **BM25 keyword store** simultaneously.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-cyan-500/30 space-y-2">
                <span className="text-cyan-400 font-bold text-xs">1. FAISS DENSE VECTOR STORE</span>
                <p className="text-[11px] text-slate-300">
                  Dense inner-product index (`IndexFlatIP`) matching deep semantic intent across Mistral 1024-dimensional embeddings.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-purple-500/30 space-y-2">
                <span className="text-purple-400 font-bold text-xs">2. BM25 SPARSE KEYWORD STORE</span>
                <p className="text-[11px] text-slate-300">
                  Exact lexical matching (`BM25Okapi`) for rare acronyms, grades, numbers, and proper nouns.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setCurrentStage('CHAT')}
                className="px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all"
              >
                Proceed to Live Chat Studio →
              </button>
            </div>
          </div>
        )}

        {/* STAGE 06: LIVE CHAT STUDIO */}
        {currentStage === 'CHAT' && (
          <div className="space-y-8 animate-fadeIn">
            <FullChatStudio
              messages={messages}
              onSendMessage={handleSendMessage}
              isExecuting={isExecuting}
              documents={documents}
              onOpenUpload={() => setCurrentStage('INGEST')}
            />
          </div>
        )}

      </div>
    </div>
  );
};
