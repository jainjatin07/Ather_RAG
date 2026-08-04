import React from 'react';
import { useSystem } from '../../store/systemStore';
import { Cpu, RefreshCw, Layers } from 'lucide-react';

interface FixedNavigationProps {
  onToggleArchitecture: () => void;
}

export const FixedNavigation: React.FC<FixedNavigationProps> = ({ onToggleArchitecture }) => {
  const { setStageIndex, threadId, setNewThread } = useSystem();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between pointer-events-none font-mono text-xs">
      <div className="flex items-center space-x-3 pointer-events-auto bg-slate-950/80 border border-white/10 backdrop-blur-xl px-4 py-2 rounded-2xl shadow-2xl">
        <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
        <span className="font-heading font-extrabold text-sm text-white tracking-wider">
          RAG//SYSTEM
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
          v2.4 PROD
        </span>
      </div>

      <div className="flex items-center space-x-3 pointer-events-auto">
        <button
          onClick={onToggleArchitecture}
          className="px-3.5 py-2 rounded-2xl bg-slate-950/80 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 backdrop-blur-xl transition-all flex items-center space-x-1.5 shadow-xl"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>ARCHITECTURE</span>
        </button>

        <button
          onClick={() => setStageIndex(12)}
          className="px-3.5 py-2 rounded-2xl bg-slate-950/80 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 backdrop-blur-xl transition-all shadow-xl"
        >
          CHAT STUDIO
        </button>

        <button
          onClick={setNewThread}
          className="px-3.5 py-2 rounded-2xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 backdrop-blur-xl transition-all flex items-center space-x-1.5 shadow-xl"
          title={`Thread ID: ${threadId}`}
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          <span>NEW THREAD</span>
        </button>
      </div>
    </header>
  );
};
