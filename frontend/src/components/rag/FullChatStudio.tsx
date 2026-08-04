import React, { useState } from 'react';
import { Send, Mic, MicOff, Paperclip, Sparkles, RefreshCw, BookOpen, Search } from 'lucide-react';
import type { ChatMessage, UploadedDocument } from '../../types/rag';

interface FullChatStudioProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isExecuting: boolean;
  documents: UploadedDocument[];
  onOpenUpload: () => void;
}

export const FullChatStudio: React.FC<FullChatStudioProps> = ({
  messages,
  onSendMessage,
  isExecuting,
  documents,
  onOpenUpload,
}) => {
  const [inputText, setInputText] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isExecuting) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const toggleSpeechToText = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    if (!isListening) {
      setIsListening(true);
      recognition.start();
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } else {
      setIsListening(false);
      recognition.stop();
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-white/10 backdrop-blur-2xl bg-slate-950/80 flex flex-col justify-between h-[660px] shadow-2xl relative">
      
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-xs">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-white font-bold font-heading text-sm">Conversational Hybrid RAG Studio</h3>
            <p className="text-[10px] text-slate-400">LangGraph Checkpoint Memory Active</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenUpload}
            className="px-3 py-1.5 rounded-full bg-slate-900 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center space-x-1.5 hover:border-cyan-400 transition-all"
          >
            <span>📄 {documents.length} Connected</span>
          </button>

          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 font-mono text-xs my-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-4 rounded-2xl space-y-3 ${
                msg.sender === 'user'
                  ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-100 rounded-tr-none shadow-lg shadow-cyan-500/10'
                  : msg.route === 'BLOCKED'
                  ? 'bg-red-950/70 border border-red-500/40 text-red-200 rounded-tl-none'
                  : 'bg-slate-900/90 border border-white/10 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] opacity-80 border-b border-white/10 pb-1.5 gap-2">
                <span className="font-bold">{msg.sender === 'user' ? 'YOU' : 'HYBRID AGENT'}</span>
                {msg.route && (
                  <div className="flex items-center space-x-1">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      msg.route === 'RAG'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : msg.route === 'BLOCKED'
                        ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                        : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    }`}>
                      ROUTE: {msg.route}
                    </span>
                  </div>
                )}
              </div>

              {msg.rewrittenQuery && (
                <div className="p-2 rounded-xl bg-slate-950 border border-cyan-500/30 text-[10px] text-cyan-300 space-y-0.5 font-mono">
                  <span className="text-slate-400 font-bold flex items-center space-x-1">
                    <Search className="w-3 h-3 text-cyan-400" />
                    <span>REWRITTEN SEARCH QUERY (`rag_node`):</span>
                  </span>
                  <p className="italic">"{msg.rewrittenQuery}"</p>
                </div>
              )}

              <p className="whitespace-pre-wrap leading-relaxed font-sans text-xs text-slate-200">{msg.text}</p>

              {msg.sources && msg.sources.length > 0 && (
                <div className="pt-2 border-t border-white/10 space-y-1 font-mono text-[10px]">
                  <span className="text-cyan-400 font-bold flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>RETRIEVED SOURCES:</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.sources.map((src) => (
                      <span key={src.id} className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                        📄 {src.sourceDoc}{src.page ? ` (Page ${src.page})` : ''}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="pt-3 border-t border-white/10 flex items-center space-x-2">
        <button
          type="button"
          onClick={onOpenUpload}
          className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
          title="Upload document to data/"
        >
          <Paperclip className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={toggleSpeechToText}
          className={`p-3 rounded-xl border transition-all ${
            isListening
              ? 'bg-red-500 text-white border-red-400 animate-pulse'
              : 'bg-slate-900 border-white/10 text-slate-400 hover:text-cyan-400'
          }`}
          title={isListening ? 'Listening...' : 'Speech-to-Text Voice Input'}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask a question or test guardrails..."
          disabled={isExecuting}
          className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
        />

        <button
          type="submit"
          disabled={isExecuting || !inputText.trim()}
          className="p-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all disabled:opacity-40"
        >
          {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
};
