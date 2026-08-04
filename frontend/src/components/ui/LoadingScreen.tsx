import React, { useState, useEffect } from 'react';
import { Cpu } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState<number>(0);
  const [stageText, setStageText] = useState<string>('WORLD');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        if (next > 25 && next <= 50) setStageText('SHADERS');
        else if (next > 50 && next <= 75) setStageText('SYSTEM');
        else if (next > 75) setStageText('INTERFACE');
        return Math.min(next, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#05070d] flex flex-col items-center justify-center font-mono text-xs text-slate-100 p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mx-auto animate-pulse shadow-2xl shadow-cyan-500/20">
          <Cpu className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-heading font-extrabold text-white tracking-tight">
            INITIALIZING KNOWLEDGE SYSTEM
          </h2>
          <p className="text-slate-400 text-xs font-mono">
            Loading spatial 3D WebGL environment & LangGraph state engine...
          </p>
        </div>

        <div className="space-y-2 pt-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-cyan-400 font-bold">LOADING STAGE: {stageText}</span>
            <span className="text-slate-300 font-bold">{progress}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-purple-500 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between text-[9px] text-slate-500 pt-4">
          <span>01 WORLD</span>
          <span>02 SHADERS</span>
          <span>03 SYSTEM</span>
          <span>04 INTERFACE</span>
        </div>
      </div>
    </div>
  );
};
