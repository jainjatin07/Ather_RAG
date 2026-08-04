import React, { useState, useEffect } from 'react';
import { Cpu, Upload, Terminal, Eye } from 'lucide-react';
import type { ViewMode } from '../../types/rag';

interface ProfessionalNavbarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onOpenUpload: () => void;
  documentCount: number;
}

export const ProfessionalNavbar: React.FC<ProfessionalNavbarProps> = ({
  viewMode,
  setViewMode,
  onOpenUpload,
}) => {
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'ping', thread_id: 'ping' }),
        });
        setBackendOnline(res.ok);
      } catch (err) {
        setBackendOnline(false);
      }
    };
    checkBackend();
    const interval = setInterval(checkBackend, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-slate-950/80 border-b border-white/10 px-4 lg:px-8 py-3.5 flex items-center justify-between shadow-2xl">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[1px] shadow-lg shadow-cyan-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
            <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-heading font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              HYBRID RAG
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              v2.4 PROD
            </span>
          </div>
          <p className="text-[11px] font-mono text-slate-400 hidden sm:block">
            LangGraph Agent • FAISS + BM25 Dual Index • Mistral • Groq
          </p>
        </div>
      </div>

      <nav className="hidden lg:flex items-center space-x-6 text-xs font-mono">
        <a href="#playground" className="text-slate-300 hover:text-cyan-400 transition-colors">Playground</a>
        <a href="#stacked-features" className="text-slate-300 hover:text-cyan-400 transition-colors">Features</a>
        <a href="#how-it-works" className="text-slate-300 hover:text-cyan-400 transition-colors">Workflow</a>
        <a href="#architecture" className="text-slate-300 hover:text-cyan-400 transition-colors">Architecture</a>
      </nav>

      <div className="flex items-center space-x-3">
        <div className="bg-slate-900/90 border border-white/10 p-1 rounded-2xl flex items-center text-[11px] font-mono">
          <button
            onClick={() => setViewMode('USER')}
            className={`px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1.5 ${
              viewMode === 'USER'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>USER VIEW</span>
          </button>
          <button
            onClick={() => setViewMode('ENGINEERING')}
            className={`px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1.5 ${
              viewMode === 'ENGINEERING'
                ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>ENGINEERING VIEW</span>
          </button>
        </div>

        <button
          onClick={onOpenUpload}
          className="px-4 py-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20 flex items-center space-x-1.5"
        >
          <Upload className="w-4 h-4" />
          <span className="hidden sm:inline">Upload Knowledge</span>
        </button>

        <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-2xl bg-slate-900 border border-white/10 text-[11px] font-mono">
          <span className={`w-2 h-2 rounded-full ${backendOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
          <span className="text-slate-300 hidden sm:inline">
            {backendOnline ? 'PYTHON API ONLINE' : 'DEMO ENGINE'}
          </span>
        </div>
      </div>
    </header>
  );
};
