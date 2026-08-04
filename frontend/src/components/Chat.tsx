import React, { useState } from 'react';
import { Send, Mic, MicOff, Paperclip, Sparkles, RefreshCw, BookOpen } from 'lucide-react';
import { DocumentIndicator } from './DocumentIndicator';
import type { ChatMessage, UploadedDocument } from '../types/rag';

interface ChatProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isExecuting: boolean;
  documents: UploadedDocument[];
  onOpenUpload: () => void;
}

export const Chat: React.FC<ChatProps> = ({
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
    <div className="glass-panel rounded-3xl p-6 border border-white/10 backdrop-blur-xl bg-slate-950/80 flex flex-col justify-between h-[640px] shadow-2xl relative">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-xs">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-white font-bold text-sm font-heading">AI Assistant</span>
          </div>
          <div className="flex items-center space-x-1 text-emerald-400 text-[10px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Ready</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Document Indicator Pill */}
          <DocumentIndicator documents={documents} onOpenUpload={onOpenUpload} />

          {/* Context Active Pill */}
          <div
            className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 text-slate-400 text-[10px] cursor-help"
            title="The assistant remembers the current conversation context via LangGraph checkpointing."
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>Context Active</span>
          </div>
        </div>
      </div>

      {/* Messages Scrollable Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 font-mono text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-4 rounded-2xl space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-100 rounded-tr-none shadow-lg shadow-cyan-500/10'
                  : msg.route === 'BLOCKED'
                  ? 'bg-red-950/60 border border-red-500/40 text-red-200 rounded-tl-none'
                  : 'bg-slate-900 border border-white/10 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] opacity-70 border-b border-white/5 pb-1">
                <span className="font-bold">{msg.sender === 'user' ? 'YOU' : 'AI ASSISTANT'}</span>
                {msg.route && (
                  <span className="px-1.5 py-0.5 rounded bg-black/40 text-cyan-300 font-bold">
                    ROUTE: {msg.route}
                  </span>
                )}
              </div>

              <p className="whitespace-pre-wrap leading-relaxed font-sans text-xs text-slate-200">{msg.text}</p>

              {/* Source Citations */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 pt-2 border-t border-white/10 space-y-1.5 font-mono text-[10px]">
                  <span className="text-cyan-400 font-bold flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>RETRIEVED SOURCES:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((src) => (
                      <span key={src.id} className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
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

      {/* Input Form Bar */}
      <form onSubmit={handleSubmit} className="mt-4 pt-4 border-t border-white/10 flex items-center space-x-2">
        {/* Attachment Icon */}
        <button
          type="button"
          onClick={onOpenUpload}
          className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
          title="Upload Document to Knowledge Base"
        >
          <Paperclip className="w-4 h-4" />
        </button>

        {/* Microphone STT */}
        <button
          type="button"
          onClick={toggleSpeechToText}
          className={`p-3 rounded-xl border transition-all ${
            isListening
              ? 'bg-red-500 text-white border-red-400 animate-pulse'
              : 'bg-slate-900 border-white/10 text-slate-400 hover:text-cyan-400'
          }`}
          title={isListening ? 'Listening... Speak now' : 'Voice Input (Speech-to-Text)'}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        {/* Text Input */}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask anything..."
          disabled={isExecuting}
          className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
        />

        {/* Send Button */}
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
