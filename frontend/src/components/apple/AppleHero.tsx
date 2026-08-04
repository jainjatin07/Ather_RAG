import React from 'react';
import { IntegratedPromptBar } from './IntegratedPromptBar';
import { LiveClassifierPlayground } from './LiveClassifierPlayground';
import type { ChatMessage, UploadedDocument } from '../../types/rag';
import { Sparkles, Database } from 'lucide-react';

interface AppleHeroProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isExecuting: boolean;
  documents: UploadedDocument[];
  onUploadSuccess: (doc: UploadedDocument) => void;
}

export const AppleHero: React.FC<AppleHeroProps> = ({
  messages,
  onSendMessage,
  isExecuting,
  documents,
  onUploadSuccess
}) => {
  return (
    <section className="relative w-full min-h-[92vh] flex flex-col justify-center items-center px-4 lg:px-12 py-12 overflow-hidden bg-grid-pattern bg-radial-glow">
      
      <div className="relative z-10 max-w-5xl mx-auto w-full text-center space-y-8">
        
        {/* Apple Pill Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-950/80 border border-cyan-500/30 backdrop-blur-2xl text-xs font-mono text-cyan-300 shadow-xl">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>CONVERSATIONAL HYBRID RAG INTELLIGENCE</span>
        </div>

        {/* Headings */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Ask Anything.<br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Or Ask Your Documents.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed font-sans">
            An intelligent assistant powered by a LangGraph classifier router that seamlessly decides whether to answer from your document knowledge base or general AI knowledge.
          </p>
        </div>

        {/* Connected Documents Counter */}
        <div className="flex items-center justify-center space-x-2 text-xs font-mono text-cyan-400">
          <Database className="w-4 h-4" />
          <span>KNOWLEDGE STORE: {documents.length} DOCUMENT{documents.length === 1 ? '' : 'S'} INDEXED</span>
        </div>

        {/* Integrated Apple Prompt Bar */}
        <IntegratedPromptBar
          onSendMessage={onSendMessage}
          isExecuting={isExecuting}
          onUploadSuccess={onUploadSuccess}
        />

        {/* Live Conversation & Classifier Decision Window */}
        <LiveClassifierPlayground
          messages={messages}
          isExecuting={isExecuting}
        />

      </div>
    </section>
  );
};
