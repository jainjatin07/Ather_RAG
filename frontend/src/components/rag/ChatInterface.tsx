import React, { useState } from 'react';
import { Send, Mic, MicOff, Sparkles, BookOpen, ExternalLink, RefreshCw } from 'lucide-react';
import type { ChatMessage, SourceReference } from '../../types/rag';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isExecuting: boolean;
  onSelectSource?: (src: SourceReference) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isExecuting,
  onSelectSource,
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
    <div className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-[640px] shadow-2xl relative">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-white font-bold">Hybrid RAG Conversational Assistant</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-400 text-[10px]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>LANGGRAPH MEMORY CHECKPOINT</span>
        </div>
      </div>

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
                  : (msg.route || msg.queryType) === 'BLOCKED'
                  ? 'bg-red-950/60 border border-red-500/40 text-red-200 rounded-tl-none'
                  : 'bg-slate-900 border border-white/10 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] opacity-70 border-b border-white/5 pb-1">
                <span className="font-bold">{msg.sender === 'user' ? 'USER' : 'HYBRID AGENT'}</span>
                {(msg.route || msg.queryType) && (
                  <span className="px-1.5 py-0.5 rounded bg-black/40 text-cyan-300 font-bold">
                    ROUTE: {msg.route || msg.queryType}
                  </span>
                )}
              </div>

              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>

              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 pt-2 border-t border-white/10 space-y-1.5 font-mono text-[10px]">
                  <span className="text-cyan-400 font-bold flex items-center space-x-1">
                    <BookOpen className="w-3 h-3" />
                    <span>RETRIEVED SOURCES:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((src) => (
                      <button
                        key={src.id}
                        onClick={() => onSelectSource && onSelectSource(src)}
                        className="px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 transition-all flex items-center space-x-1"
                      >
                        <span>📄 {src.sourceDoc}{src.page ? ` (Page ${src.page})` : ''}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 pt-4 border-t border-white/10 flex items-center space-x-2">
        <button
          type="button"
          onClick={toggleSpeechToText}
          className={`p-3.5 rounded-xl border transition-all ${
            isListening
              ? 'bg-red-500 text-white border-red-400 animate-pulse'
              : 'bg-slate-900 border-white/10 text-slate-400 hover:text-cyan-400'
          }`}
          title={isListening ? 'Listening... Speak now' : 'Voice Input (Speech-to-Text)'}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask anything about your documents..."
          disabled={isExecuting}
          className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
        />

        <button
          type="submit"
          disabled={isExecuting || !inputText.trim()}
          className="p-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold transition-all disabled:opacity-40"
        >
          {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin text-slate-950" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
};
