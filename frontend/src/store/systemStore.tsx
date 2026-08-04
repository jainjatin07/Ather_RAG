import React, { createContext, useContext, useState, useEffect } from 'react';
import type { SpatialStage, QueryRoute, GuardrailStatus, UploadedDocument, ChatMessage } from '../types';
import { ApiService } from '../services/api';

export const STAGES: Array<{ id: SpatialStage; number: string; title: string; subtitle: string; techLabel: string }> = [
  { id: '01_LANDSCAPE', number: '01', title: 'KNOWLEDGE BECOMES INTELLIGENCE.', subtitle: 'An interactive retrieval-augmented intelligence system.', techLabel: 'SYSTEM//MONOLITH' },
  { id: '02_INGESTION', number: '02', title: 'FEED THE SYSTEM KNOWLEDGE.', subtitle: 'Upload documents to build your private hybrid knowledge store.', techLabel: 'INGEST' },
  { id: '03_CHUNKING', number: '03', title: 'TEXT BECOMES MEANING.', subtitle: 'Recursive character splitting and 1024-dimensional dense embeddings.', techLabel: 'CHUNK//EMBED' },
  { id: '04_INDEXING', number: '04', title: 'HYBRID RETRIEVAL.', subtitle: 'Semantic vector space meets lexical precision indexing.', techLabel: 'FAISS//BM25' },
  { id: '05_QUERY', number: '05', title: 'ASK THE SYSTEM.', subtitle: 'Queries enter the computational architecture as luminous data streams.', techLabel: 'QUERY' },
  { id: '06_GUARDRAIL', number: '06', title: 'INPUT GUARDRAIL.', subtitle: 'Queries are validated for security before entering the reasoning pipeline.', techLabel: 'VALIDATE' },
  { id: '07_ROUTER', number: '07', title: 'LANGGRAPH ROUTER.', subtitle: 'LLM Intent Classifier dynamically determines RAG vs General LLM path.', techLabel: 'ROUTE' },
  { id: '08_GENERAL_LLM', number: '08', title: 'GENERAL INTELLIGENCE.', subtitle: 'Direct LLM reasoning path bypassing document retrieval.', techLabel: 'GENERAL_LLM' },
  { id: '09_RAG_PATH', number: '09', title: 'DUAL STREAM RETRIEVAL.', subtitle: 'Parallel candidate search across FAISS vector & BM25 keyword stores.', techLabel: 'PARALLEL_SEARCH' },
  { id: '10_RERANKER', number: '10', title: 'CROSS-ENCODER RERANKING.', subtitle: 'Candidates reordered by cross-encoder query-document relevance.', techLabel: 'RERANK' },
  { id: '11_CONTEXT', number: '11', title: 'RETRIEVE. REFINE. REASON.', subtitle: 'Individual fragments combine into one structured context object.', techLabel: 'CONTEXT_BUILDER' },
  { id: '12_LLM_CORE', number: '12', title: 'CONTEXT-AWARE GENERATION.', subtitle: 'Context and query activate the central AI reasoning core.', techLabel: 'LLM_GENERATE' },
  { id: '13_CHAT', number: '13', title: 'KNOWLEDGE AI CHAT STUDIO.', subtitle: 'Conversational grounded assistant with LangGraph thread memory.', techLabel: 'CHAT_TERMINAL' },
];

interface SystemContextType {
  stageIndex: number;
  activeStage: SpatialStage;
  setStageIndex: (idx: number) => void;
  threadId: string;
  setNewThread: () => void;
  activeRoute: QueryRoute;
  setActiveRoute: (r: QueryRoute) => void;
  guardrailStatus: GuardrailStatus;
  setGuardrailStatus: (g: GuardrailStatus) => void;
  documents: UploadedDocument[];
  addDocument: (doc: UploadedDocument) => void;
  messages: ChatMessage[];
  isExecuting: boolean;
  handleSendMessage: (text: string) => Promise<void>;
  handleFileUpload: (file: File) => Promise<void>;
  isUploading: boolean;
  activeHoverComponent: string | null;
  setActiveHoverComponent: (name: string | null) => void;
}

const SystemContext = createContext<SystemContextType | null>(null);

export const SystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [threadId, setThreadId] = useState<string>(`thread-${Date.now()}`);
  const [activeRoute, setActiveRoute] = useState<QueryRoute>('RAG');
  const [guardrailStatus, setGuardrailStatus] = useState<GuardrailStatus>('SAFE');
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [activeHoverComponent, setActiveHoverComponent] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: "System initialized. Upload a document to index private knowledge, or ask a question to trigger the LangGraph router.",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  useEffect(() => {
    ApiService.listDocuments().then(setDocuments);
  }, []);

  const setNewThread = () => {
    const newId = `thread-${Date.now()}`;
    setThreadId(newId);
    setMessages([
      {
        id: 'msg-init',
        sender: 'assistant',
        text: "New conversation thread initialized.",
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  const addDocument = (doc: UploadedDocument) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isExecuting) return;

    setIsExecuting(true);
    const userMsgId = `msg-${Date.now()}`;
    setMessages(prev => [...prev, { id: userMsgId, sender: 'user', text, timestamp: new Date().toLocaleTimeString() }]);

    try {
      const res = await ApiService.sendMessage(text, threadId);
      setActiveRoute(res.route);
      setGuardrailStatus(res.guardrail_status || 'SAFE');

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: res.answer,
        route: res.route,
        guardrailStatus: res.guardrail_status,
        rewrittenQuery: res.rewritten_query,
        sources: res.sources,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsExecuting(false);
    } catch (err) {
      setIsExecuting(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const res = await ApiService.uploadDocument(file);
      addDocument(res);
      setIsUploading(false);
    } catch (err) {
      setIsUploading(false);
    }
  };

  const activeStage = STAGES[stageIndex]?.id || '01_LANDSCAPE';

  return (
    <SystemContext.Provider
      value={{
        stageIndex,
        activeStage,
        setStageIndex,
        threadId,
        setNewThread,
        activeRoute,
        setActiveRoute,
        guardrailStatus,
        setGuardrailStatus,
        documents,
        addDocument,
        messages,
        isExecuting,
        handleSendMessage,
        handleFileUpload,
        isUploading,
        activeHoverComponent,
        setActiveHoverComponent
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error('useSystem must be used within SystemProvider');
  return ctx;
};
