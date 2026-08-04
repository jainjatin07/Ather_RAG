import React from 'react';
import { useSystem, STAGES } from '../../store/systemStore';
import { DocumentUpload } from '../upload/DocumentUpload';
import { ChatInterface } from '../chat/ChatInterface';
import { ArrowDown, Sparkles, Send } from 'lucide-react';

export const ScrollOverlay: React.FC = () => {
  const { stageIndex, setStageIndex, handleSendMessage, isExecuting } = useSystem();
  const [quickQuery, setQuickQuery] = React.useState<string>('');

  const currentInfo = STAGES[stageIndex] || STAGES[0];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    handleSendMessage(quickQuery);
    setQuickQuery('');
    setStageIndex(12); // Advance to chat stage
  };

  return (
    <div className="relative z-10 w-full min-h-screen font-mono text-slate-100 flex flex-col justify-between p-6 lg:p-12 pointer-events-none">
      <div className="pt-16 max-w-4xl mx-auto w-full text-center space-y-3 pointer-events-auto animate-fadeIn">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/30 backdrop-blur-xl text-[11px] font-mono text-cyan-300 shadow-2xl">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>SCENE {currentInfo.number} // {currentInfo.techLabel}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
          {currentInfo.title}
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-sans leading-relaxed">
          {currentInfo.subtitle}
        </p>
      </div>

      <div className="my-8 max-w-4xl mx-auto w-full pointer-events-auto flex items-center justify-center">
        {stageIndex === 0 && (
          <div className="text-center pt-8">
            <button
              onClick={() => setStageIndex(1)}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs transition-all shadow-2xl shadow-cyan-500/25 flex items-center space-x-2 mx-auto"
            >
              <span>ENTER SYSTEM</span>
              <ArrowDown className="w-4 h-4 text-slate-950 animate-bounce" />
            </button>
          </div>
        )}

        {stageIndex === 1 && (
          <DocumentUpload />
        )}

        {stageIndex === 4 && (
          <form onSubmit={handleQuickSubmit} className="w-full max-w-xl glass-panel rounded-3xl p-3 border border-cyan-500/40 backdrop-blur-2xl bg-slate-950/85 flex items-center space-x-3 shadow-2xl">
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Ask anything..."
              disabled={isExecuting}
              className="flex-1 bg-transparent border-none text-sm text-white placeholder-slate-500 focus:outline-none font-mono px-3"
            />
            <button
              type="submit"
              disabled={isExecuting || !quickQuery.trim()}
              className="p-3 rounded-2xl bg-cyan-500 text-slate-950 font-bold transition-all shadow-lg shadow-cyan-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        {stageIndex === 12 && (
          <ChatInterface />
        )}
      </div>

      <div className="pb-4 max-w-4xl mx-auto w-full flex items-center justify-between pointer-events-auto border-t border-white/10 pt-4 text-xs font-mono">
        <button
          onClick={() => setStageIndex(Math.max(0, stageIndex - 1))}
          disabled={stageIndex === 0}
          className="px-4 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-slate-300 hover:text-cyan-400 disabled:opacity-30 transition-all"
        >
          ← PREVIOUS SCENE
        </button>

        <span className="text-cyan-400 font-bold">
          {currentInfo.number} / 13
        </span>

        <button
          onClick={() => setStageIndex(Math.min(STAGES.length - 1, stageIndex + 1))}
          disabled={stageIndex === STAGES.length - 1}
          className="px-4 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-slate-300 hover:text-cyan-400 disabled:opacity-30 transition-all"
        >
          NEXT SCENE →
        </button>
      </div>
    </div>
  );
};
