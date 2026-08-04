import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Mic, ArrowUp, X, FileText, Trash2, Loader2, CheckCircle2, Copy, Check } from 'lucide-react';
import { ApiService } from '../../services/api';
import { MatrixRainCanvas } from './MatrixRainCanvas';
import type { ChatMessage } from '../../types';

export const LatticeHero: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [isEmbedding, setIsEmbedding] = useState<boolean>(false);
  const [embeddingStep, setEmbeddingStep] = useState<string>('');
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [threadId, setThreadId] = useState<string>(`thread-${Date.now()}`);
  const [indexedDocs, setIndexedDocs] = useState<Array<{ filename: string; size: string; modTime: string }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt effect for 3D card stack
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const fetchIndexedDocs = async () => {
    try {
      const docs = await ApiService.getDocuments();
      setIndexedDocs(docs || []);
    } catch (e) {
      console.warn("Could not fetch documents", e);
    }
  };

  React.useEffect(() => {
    fetchIndexedDocs();
    const handleDocsUpdate = () => {
      fetchIndexedDocs();
    };
    window.addEventListener('documentsUpdated', handleDocsUpdate);
    return () => {
      window.removeEventListener('documentsUpdated', handleDocsUpdate);
    };
  }, []);

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  // Helper to format Markdown links, bare URLs, and bold text into interactive JSX elements
  const renderFormattedResponseText = (text: string) => {
    if (!text) return null;
    const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      if (match[1] && match[2]) {
        parts.push(
          <a
            key={match.index}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2E3597] underline font-semibold hover:text-indigo-800 transition-colors inline-flex items-center gap-0.5"
          >
            {match[1]}
          </a>
        );
      } else if (match[3]) {
        parts.push(
          <a
            key={match.index}
            href={match[3]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2E3597] underline font-semibold hover:text-indigo-800 transition-colors inline-flex items-center gap-0.5"
          >
            {match[3]}
          </a>
        );
      }

      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return (
      <span className="whitespace-pre-wrap">
        {parts.map((part) => {
          if (typeof part === 'string') {
            const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
            return boldParts.map((bPart, bIdx) => {
              if (bPart.startsWith('**') && bPart.endsWith('**')) {
                return <strong key={bIdx} className="font-semibold text-slate-900">{bPart.slice(2, -2)}</strong>;
              }
              return bPart;
            });
          }
          return part;
        })}
      </span>
    );
  };

  const isLongPrompt = inputText.includes('\n') || inputText.length > 60 || attachedFiles.length > 2;

  // Auto-expand prompt bar textarea like in Claude, ChatGPT & Gemini
  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const targetMaxHeight = isLongPrompt ? 280 : 120;
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, targetMaxHeight)}px`;
    }
  }, [inputText, isLongPrompt]);

  // Internal smooth auto-scroll for chat container (prevents window/page scrolling & swiping)
  React.useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isExecuting]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      setAttachedFiles(prev => [...prev, ...filesArray]);

      setIsEmbedding(true);

      for (const file of filesArray) {
        setEmbeddingStep(`Waiting in processing queue...`);
        await new Promise(r => setTimeout(r, 400));

        setEmbeddingStep(`Parsing ${file.name} & cleaning formatting...`);
        await new Promise(r => setTimeout(r, 500));

        setEmbeddingStep(`Running build_index.py: Generating Mistral 1024D embeddings...`);
        await ApiService.uploadDocument(file);

        setEmbeddingStep(`Building FAISS Vectorstore & BM25 Lexical store...`);
        await new Promise(r => setTimeout(r, 500));
      }

      setEmbeddingStep('✅ Embeddings generated & retriever ready!');
      fetchIndexedDocs();

      setTimeout(() => {
        setIsEmbedding(false);
        setEmbeddingStep('');
      }, 2500);
    }
  };

  const removeFile = async (idx: number) => {
    const targetFile = attachedFiles[idx];
    if (targetFile) {
      setIsEmbedding(true);
      setEmbeddingStep(`Purging ${targetFile.name} & deleting vectorstore/bm25_store...`);
      try {
        await ApiService.deleteDocument(targetFile.name);
      } catch (err) {
        console.error("Delete failed", err);
      }
      setAttachedFiles(prev => prev.filter((_, i) => i !== idx));
      setEmbeddingStep('✅ Deleted file & rebuilt stores!');
      fetchIndexedDocs();
      setTimeout(() => {
        setIsEmbedding(false);
        setEmbeddingStep('');
      }, 2000);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setInputText('');
    setThreadId(`thread-${Date.now()}`);
  };

  const handleSend = async () => {
    if (!inputText.trim() || isExecuting || isEmbedding) return;

    const userText = inputText;
    setInputText('');
    setIsExecuting(true);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString(),
    };

    // Mark any pending interrupt cards as resolved
    setMessages(prev =>
      prev.map(m => (m.isInterrupt || m.route === 'HUMAN_APPROVAL_REQUIRED' ? { ...m, isInterrupt: false, route: 'GENERAL' } : m))
    );

    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await ApiService.sendMessage(userText, threadId);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: res.answer,
        route: res.route,
        sources: res.sources,
        isInterrupt: res.isInterrupt || res.route === 'HUMAN_APPROVAL_REQUIRED',
        options: res.options || ['yes', 'no'],
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages(prev => [...prev, botMsg]);
      setIsExecuting(false);
    } catch (err) {
      setIsExecuting(false);
    }
  };

  const handleHumanDecision = async (decision: 'yes' | 'no') => {
    if (isExecuting) return;

    // Mark previous interrupt card as resolved
    setMessages(prev =>
      prev.map(m => (m.isInterrupt || m.route === 'HUMAN_APPROVAL_REQUIRED' ? { ...m, isInterrupt: false, route: 'GENERAL' } : m))
    );

    const label = decision === 'yes' ? 'Yes, answer using general knowledge.' : 'No, do not use general knowledge.';
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: label,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsExecuting(true);

    try {
      const res = await ApiService.sendMessage(decision, threadId);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: res.answer,
        route: 'GENERAL',
        sources: [],
        isInterrupt: res.isInterrupt || res.route === 'HUMAN_APPROVAL_REQUIRED',
        options: res.options,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("Decision response failed", err);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <header className="relative min-h-screen pt-36 pb-20 flex items-center overflow-hidden" id="top">
      <div className="dot-field" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Copy & Modern ChatGPT / Gemini Style Prompt Capsule (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="space-y-4">
            <div className="font-mono text-xs uppercase tracking-widest text-[#8B8F9E]">
              Retrieval-augmented answers, grounded and cited
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-semibold text-[#12131A] leading-[1.08]">
              Ask your documents<br />
              <em className="not-italic text-[#2E3597]">anything.</em>
            </h1>

            <p className="text-lg text-[#565A68] leading-relaxed max-w-xl font-sans">
              Ather RAG reads the manuals, reports, and policies your team already has — indexes them for meaning and for keywords — and answers in seconds, with the source attached.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2.5 font-sans text-xs">
            <span className="px-3.5 py-2 rounded-full bg-white border border-[#C7CAD6] text-[#565A68] shadow-sm">
              Hybrid retrieval — <b className="text-[#2E3597] font-medium">FAISS + BM25</b>
            </span>
            <span className="px-3.5 py-2 rounded-full bg-white border border-[#C7CAD6] text-[#565A68] shadow-sm">
              Cross-encoder <b className="text-[#2E3597] font-medium">reranked</b>
            </span>
            <span className="px-3.5 py-2 rounded-full bg-white border border-[#C7CAD6] text-[#565A68] shadow-sm">
              <b className="text-[#0F7A80] font-medium">Incremental</b> indexing & <b className="text-[#0F7A80] font-medium">selective</b> purge
            </span>
            <span className="px-3.5 py-2 rounded-full bg-white border border-[#C7CAD6] text-[#565A68] shadow-sm">
              <b className="text-[#2E3597] font-medium">Guardrailed</b> input
            </span>
          </div>

          {/* PREMIUM MINIMAL CHAT INTERFACE & FLOATING PROMPT BAR */}
          <div className="w-full max-w-[820px] mx-auto space-y-5 font-sans">
            
            {/* Natural Document Answer Column & User Message Flow */}
            {messages.length > 0 && (
              <div ref={chatContainerRef} className="w-full max-w-[820px] mx-auto min-h-[320px] max-h-[58vh] overflow-y-auto pr-2 space-y-6 py-4 font-sans scrollbar-thin">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2"
                    >
                      {msg.sender === 'user' ? (
                        /* USER MESSAGE: Compact rounded bubble aligned right */
                        <div className="flex justify-end">
                          <div className="max-w-[80%] bg-slate-900 text-white px-4 py-3 rounded-2xl rounded-tr-xs text-[14px] leading-relaxed shadow-xs font-sans">
                            {msg.text}
                          </div>
                        </div>
                      ) : (
                        /* ASSISTANT ANSWER: Open document format (NO chat bubble wrapper!) */
                        <div className="w-full space-y-3 pt-2 text-left">
                          
                          {/* Metadata Header */}
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 font-medium tracking-wide border-b border-slate-100 pb-1.5">
                            <span className="flex items-center gap-1.5 uppercase">
                              {msg.route === 'RAG' ? (
                                <>
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                  <span>Document Grounded</span>
                                </>
                              ) : (
                                <>
                                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                                  <span>General Knowledge</span>
                                </>
                              )}
                            </span>

                            {msg.route === 'RAG' && msg.sources && msg.sources.length > 0 && (
                              <span className="text-slate-500 bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                                Cited: {msg.sources[0].sourceDoc} (Pg {msg.sources[0].page})
                              </span>
                            )}
                          </div>

                          {/* Natural Document Content Column */}
                          <div className="text-[15px] sm:text-base text-slate-800 leading-relaxed font-sans space-y-4">
                            <div className="leading-relaxed">{renderFormattedResponseText(msg.text)}</div>

                            {/* Full Retrieved Sources Chips */}
                            {msg.route === 'RAG' && msg.sources && msg.sources.length > 0 && (
                              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                                <div className="flex items-center space-x-1.5 font-mono text-[11px] font-bold text-[#2E3597] uppercase tracking-wider">
                                  <FileText className="w-3.5 h-3.5 text-[#2E3597]" />
                                  <span>Retrieved Sources ({msg.sources.length}):</span>
                                </div>
                                <div className="flex flex-wrap gap-2 pt-0.5">
                                  {msg.sources.map((src, sIdx) => (
                                    <div
                                      key={src.id || sIdx}
                                      className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-medium shadow-xs hover:bg-[#EAEBF7] hover:border-[#2E3597]/40 hover:text-[#2E3597] transition-all cursor-pointer"
                                      title={src.preview || `Source document: ${src.sourceDoc || src.filename}`}
                                    >
                                      <span className="text-[#2E3597]">📄</span>
                                      <span className="font-semibold">{src.sourceDoc || src.filename}</span>
                                      {src.page !== undefined && src.page !== null && (
                                        <span className="text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">
                                          Pg {src.page}
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Human-in-the-Loop Decision Callout */}
                            {(msg.isInterrupt || msg.route === 'HUMAN_APPROVAL_REQUIRED') && (
                              <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950 space-y-3 my-3">
                                <div className="flex items-center space-x-1.5 font-mono text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                                  <span>HUMAN-IN-THE-LOOP DECISION REQUIRED</span>
                                </div>
                                <div className="flex flex-wrap gap-2 pt-1">
                                  <button
                                    type="button"
                                    onClick={() => handleHumanDecision('yes')}
                                    className="px-4 py-2 rounded-xl bg-[#2E3597] hover:bg-slate-900 text-white text-xs font-semibold shadow-xs transition-all flex items-center space-x-1.5"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Yes, Use General LLM</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleHumanDecision('no')}
                                    className="px-4 py-2 rounded-xl bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-semibold transition-all flex items-center space-x-1.5"
                                  >
                                    <X className="w-3.5 h-3.5 text-red-500" />
                                    <span>No, Decline Request</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Answer Minimal Actions Footer */}
                          <div className="flex items-center gap-4 pt-1 text-xs text-slate-400 font-sans">
                            <button
                              type="button"
                              onClick={() => handleCopyText(msg.id, msg.text)}
                              className="flex items-center gap-1.5 hover:text-slate-700 transition-colors"
                            >
                              {copiedMsgId === msg.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-600 font-medium">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Minimal Animated Loading Dots Processing State */}
                {isExecuting && (
                  <div className="flex items-center space-x-2 text-xs font-sans text-slate-400 py-2">
                    <div className="flex items-center space-x-1">
                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">Thinking...</span>
                  </div>
                )}
              </div>
            )}

            {/* Premium Minimal Floating AI Prompt Bar */}
            <div
              id="prompt"
              className="w-full max-w-[820px] mx-auto rounded-[26px] border border-slate-200/90 focus-within:border-indigo-500/80 bg-white shadow-[0_10px_32px_-8px_rgba(0,0,0,0.06)] focus-within:shadow-[0_16px_40px_-10px_rgba(46,53,151,0.14)] transition-all duration-200 p-4 sm:p-5 flex flex-col gap-3 relative"
            >
              <input
                type="file"
                ref={fileInputRef}
                multiple
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                onChange={handleFileSelect}
              />

              {/* Multiline Auto-Growing Textarea */}
              <div className="w-full relative flex-1 flex flex-col">
                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask anything..."
                  rows={1}
                  style={{
                    minHeight: '44px',
                    maxHeight: '160px'
                  }}
                  className="w-full text-[15px] sm:text-base font-sans text-slate-800 placeholder:text-slate-400 border-none outline-none ring-0 focus:outline-none focus:ring-0 resize-none bg-transparent leading-relaxed overflow-y-auto"
                />
              </div>

              {/* Minimal Attached File Chips */}
              {attachedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
                  {attachedFiles.map((file, idx) => {
                    const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
                    return (
                      <div
                        key={idx}
                        className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200/80 rounded-full px-3 py-1 text-xs text-slate-700 transition-all group"
                      >
                        <span className="font-mono text-[9px] font-bold text-indigo-700 uppercase shrink-0">
                          {ext}
                        </span>
                        <span className="font-sans font-medium text-xs truncate max-w-[150px]">
                          {file.name}
                        </span>

                        {isEmbedding ? (
                          <span className="flex items-center space-x-1 font-mono text-[10px] text-indigo-600 shrink-0">
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>{embeddingStep || 'Indexing...'}</span>
                          </span>
                        ) : (
                          <span className="flex items-center space-x-1 text-emerald-600 shrink-0">
                            <CheckCircle2 className="w-3 h-3" />
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          className="hover:text-red-500 text-slate-400 transition-colors ml-1"
                          title="Remove file"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bottom Tool Row */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                
                {/* Left Attach Button */}
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isEmbedding}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-sans font-medium transition-colors disabled:opacity-50"
                    title="Attach a document"
                  >
                    <Plus className="w-4 h-4 text-slate-500" />
                    <span>Attach</span>
                  </button>

                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearChat}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 text-xs font-sans font-medium transition-colors"
                      title="Clear chat"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {/* Right Controls: Microphone & Visually Stronger Send Button */}
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                    title="Voice input"
                  >
                    <Mic className="w-4 h-4" />
                  </button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={handleSend}
                    disabled={!inputText.trim() || isExecuting || isEmbedding}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs ${
                      inputText.trim() && !isExecuting && !isEmbedding
                        ? 'bg-slate-900 text-white hover:bg-[#2E3597] cursor-pointer'
                        : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    }`}
                    title="Send"
                  >
                    <ArrowUp className="w-4.5 h-4.5 stroke-[2.5]" />
                  </motion.button>
                </div>

              </div>

            </div>

            <p className="text-[11px] text-slate-400 font-sans text-center">
              Ather RAG retrieves & cites grounded sources directly from your documents.
            </p>
          </div>

        </div>

        {/* Right 3D Visual Card Stack (5 Cols) */}
        <div
          className="lg:col-span-5 hero-visual cursor-pointer"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="stack relative w-full h-full"
            style={{
              transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            {/* Background Floating Rings */}
            <div className="absolute right-4 -top-8 w-32 h-32 rounded-full border border-[#C7CAD6] opacity-50" />
            <div className="absolute -left-6 bottom-16 w-16 h-16 rounded-full border border-[#0F7A80] opacity-50" />

            {/* Document Card: Always Light Paper White Theme */}
            <div className={`stack-card card-doc w-64 h-80 left-0 top-6 p-6 shadow-2xl rounded-3xl transform -rotate-6 transition-all duration-300 hover:-rotate-2 overflow-hidden relative bg-white ${
              isExecuting || isEmbedding ? 'border-2 border-[#2E3597] shadow-xl' : 'border border-[#DEE0E8]'
            }`}>
              
              {/* Light Theme Indigo/Teal Binary Matrix Rain (Rendered during query execution or embedding build) */}
              <MatrixRainCanvas isExecuting={isExecuting || isEmbedding} />

              <div className="relative z-10">
                <div className="w-9 h-9 rounded-2xl bg-[#EAEBF7] flex items-center justify-center mb-4 text-[#2E3597]">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="h-2 rounded-full bg-[#FAFAFB] border border-[#DEE0E8] w-[88%] mb-2.5" />
                <div className="h-2 rounded-full bg-[#FAFAFB] border border-[#DEE0E8] w-[96%] mb-2.5" />
                <div className="h-2 rounded-full bg-[#FAFAFB] border border-[#DEE0E8] w-[72%] mb-5" />
                <div className="h-2 rounded-full bg-[#FAFAFB] border border-[#DEE0E8] w-[96%] mb-2.5" />
                <div className="h-2 rounded-full bg-[#FAFAFB] border border-[#DEE0E8] w-[88%] mb-2.5" />
                <div className="h-2 rounded-full bg-[#FAFAFB] border border-[#DEE0E8] w-[64%]" />
              </div>
            </div>

            {/* Tag Card */}
            <div className="stack-card card-tag w-52 left-32 -top-4 p-4 shadow-2xl bg-white border border-[#DEE0E8] rounded-2xl transform rotate-3 font-mono text-[11px] z-20 transition-all duration-300">
              {(() => {
                const currentDoc = attachedFiles[attachedFiles.length - 1]?.name || indexedDocs[0]?.filename;
                const ext = currentDoc ? (currentDoc.split('.').pop()?.toUpperCase() || 'FILE') : 'NONE';
                return (
                  <>
                    <div className="flex justify-between items-center text-[#565A68] mb-1.5 gap-2">
                      <span>file</span>
                      <b className="text-[#12131A] font-medium truncate max-w-[120px]" title={currentDoc || 'No documents'}>
                        {currentDoc || 'No Document'}
                      </b>
                    </div>
                    <div className="flex justify-between text-[#565A68] mb-1.5">
                      <span>type</span><b className="text-[#12131A] font-medium">{ext}</b>
                    </div>
                    <div className="flex justify-between text-[#565A68]">
                      <span>status</span>
                      <b className={currentDoc ? "text-[#2E3597] font-medium" : "text-amber-600 font-medium"}>
                        {currentDoc ? "INDEXED" : "EMPTY"}
                      </b>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Vector Embedding Grid Card */}
            <div className="stack-card card-vec w-56 h-36 right-0 bottom-4 p-4 shadow-2xl bg-white border border-[#DEE0E8] rounded-2xl transform rotate-6 hover:rotate-3 font-mono z-20">
              <div className="text-[10px] text-[#8B8F9E] uppercase tracking-wider mb-2.5 font-bold flex items-center justify-between">
                <span>Embedding Vector</span>
                {(isExecuting || isEmbedding) && <span className="w-2 h-2 rounded-full bg-[#2E3597] animate-ping"></span>}
              </div>
              <div className="grid grid-cols-8 gap-1.5">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-full aspect-square rounded-full transition-colors ${
                      (isExecuting || isEmbedding) && i % 2 === 0
                        ? 'bg-[#2E3597] animate-pulse'
                        : i % 3 === 0
                        ? 'bg-[#0F7A80]'
                        : 'bg-[#EAEBF7]'
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </header>
  );
};
