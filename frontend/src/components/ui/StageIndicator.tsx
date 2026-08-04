import React from 'react';
import { useSystem, STAGES } from '../../store/systemStore';

export const StageIndicator: React.FC = () => {
  const { stageIndex, setStageIndex } = useSystem();

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center space-y-2 font-mono text-xs">
      <div className="text-[10px] text-slate-500 font-bold mb-1">SCENE</div>

      {STAGES.map((stg, idx) => {
        const isActive = stageIndex === idx;
        return (
          <button
            key={stg.id}
            onClick={() => setStageIndex(idx)}
            className={`group relative flex items-center transition-all ${
              isActive ? 'scale-110' : 'opacity-40 hover:opacity-100'
            }`}
            title={`${stg.number} - ${stg.title}`}
          >
            {/* Hover Tooltip */}
            <div className="absolute right-8 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-white/10 text-[10px] text-cyan-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
              {stg.number} {stg.techLabel}
            </div>

            <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all ${
              isActive
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                : 'bg-slate-900 border border-white/10 text-slate-400'
            }`}>
              {stg.number}
            </div>
          </button>
        );
      })}
    </div>
  );
};
