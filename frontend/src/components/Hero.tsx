import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Landscape } from './three/Landscape';
import { AIRouterOrb } from './three/AIRouterOrb';
import { UploadCloud, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onSelectUpload: () => void;
  onSelectChat: () => void;
  documentCount: number;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectUpload,
  onSelectChat,
  documentCount
}) => {
  return (
    <section className="relative w-full min-h-[92vh] flex flex-col justify-center items-center px-4 lg:px-12 py-12 overflow-hidden">
      {/* Background 3D Landscape Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
          <Landscape documentCount={documentCount} />
          <AIRouterOrb />
        </Canvas>
      </div>

      {/* Foreground Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto w-full text-center space-y-8">
        
        {/* Top Minimal Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-white/10 backdrop-blur-md text-[11px] font-mono text-cyan-400"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI KNOWLEDGE ASSISTANT</span>
        </motion.div>

        {/* Headings */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-4 max-w-4xl mx-auto"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-slate-100 tracking-tight leading-tight">
            Ask Anything.<br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Or Ask Your Documents.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            An intelligent assistant that knows when to search your documents and when to use general AI knowledge.
          </p>
        </motion.div>

        {/* Dual Large Minimal Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-4"
        >
          {/* Card 1: Upload Document */}
          <div
            onClick={onSelectUpload}
            className="group glass-panel rounded-3xl p-8 text-left border border-white/10 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer backdrop-blur-xl bg-slate-950/70 hover:bg-slate-900/80 shadow-2xl flex flex-col justify-between h-56"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">Upload Document</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Chat with your own knowledge. Index PDF, DOCX, or TXT into private AI store.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-cyan-400 pt-4">
              <span>Upload Knowledge</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Start Chat */}
          <div
            onClick={onSelectChat}
            className="group glass-panel rounded-3xl p-8 text-left border border-white/10 hover:border-purple-500/50 transition-all duration-300 cursor-pointer backdrop-blur-xl bg-slate-950/70 hover:bg-slate-900/80 shadow-2xl flex flex-col justify-between h-56"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">Start Chat</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Ask anything using general AI knowledge or router intelligence.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-purple-400 pt-4">
              <span>Start Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
