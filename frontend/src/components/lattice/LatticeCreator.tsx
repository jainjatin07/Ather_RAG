import React from 'react';
import { Mail, Phone } from 'lucide-react';

export const LatticeCreator: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-[#DEE0E8] relative overflow-hidden" id="creator">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 space-y-8">
        
        {/* Section Header */}
        <div className="space-y-2 text-center md:text-left">
          <div className="eyebrow font-mono text-xs uppercase text-[#2E3597] tracking-widest justify-center md:justify-start">
            SYSTEM ARCHITECT & CREATOR
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-[#12131A]">
            Built by Jatin Jain.
          </h2>
          <p className="text-sm sm:text-base text-[#565A68] font-sans leading-relaxed max-w-2xl">
            Computer Engineering Graduate & Full-Stack AI Engineer specializing in production-oriented Conversational Hybrid RAG systems and LLM Agentic Pipelines.
          </p>
        </div>

        {/* Compact Single View Card */}
        <div className="bg-[#FAFAFB] border border-[#DEE0E8] rounded-3xl p-6 lg:p-8 shadow-[0_20px_40px_-24px_rgba(18,19,26,0.18)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Left Architect Avatar & Specs (7 Cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-[#2E3597] text-white flex items-center justify-center font-heading font-bold text-xl shadow-lg shadow-[#2E3597]/25">
                JJ
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-[#12131A]">Jatin Jain</h3>
                <p className="text-xs font-sans text-[#0F7A80] font-semibold">B.Tech Computer Engineering • AI Application Architect</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-sans text-[#565A68] leading-relaxed">
              Designed and developed <strong className="text-[#12131A]">Ather RAG</strong> from scratch — featuring LLM security guardrails, multi-turn LangGraph checkpoint memory, dual dense (FAISS 1024D) & sparse (BM25) hybrid retrieval, cross-encoder reranking, and an interactive WebGL interface.
            </p>

            {/* Core Architecture Badges */}
            <div className="flex flex-wrap gap-2 font-sans text-xs">
              <span className="px-3 py-1 rounded-full bg-white border border-[#C7CAD6] text-[#2E3597] font-semibold">
                LangGraph State Machine
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#C7CAD6] text-[#2E3597] font-semibold">
                FAISS Vector Store
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#C7CAD6] text-[#2E3597] font-semibold">
                BM25 Lexical Store
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#C7CAD6] text-[#0F7A80] font-semibold">
                Cross-Encoder Reranker
              </span>
            </div>
          </div>

          {/* Right Icon-Only Logo Buttons (5 Cols) - Pixel Squircle Icons with Tooltips */}
          <div className="md:col-span-5 bg-white border border-[#DEE0E8] rounded-2xl p-6 flex flex-col items-center justify-center space-y-4 font-sans text-xs text-center shadow-sm">
            <div className="font-bold text-[#12131A] text-sm uppercase tracking-wider text-center">
              Connect with Jatin Jain
            </div>

            {/* Pixel Squircle Logo Buttons Only */}
            <div className="flex items-center justify-center gap-3">
              
              {/* Portfolio Link Icon */}
              <a
                href="https://portfoliojatinjain.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center transition-all shadow-md hover:-translate-y-1"
                title="Portfolio: portfoliojatinjain.netlify.app"
              >
                <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>
                <span className="absolute -bottom-8 px-2 py-0.5 rounded bg-[#12131A] text-white font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  Portfolio
                </span>
              </a>

              {/* LinkedIn Icon */}
              <a
                href="https://www.linkedin.com/in/jainjatin07/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 rounded-2xl bg-[#0A66C2] hover:bg-[#084e96] text-white flex items-center justify-center transition-all shadow-md hover:-translate-y-1"
                title="LinkedIn Profile: jainjatin07"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                <span className="absolute -bottom-8 px-2 py-0.5 rounded bg-[#12131A] text-white font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  LinkedIn
                </span>
              </a>

              {/* Email Icon */}
              <a
                href="mailto:jainjatin386@gmail.com"
                className="group relative w-11 h-11 rounded-2xl bg-[#2E3597] hover:bg-[#12131A] text-white flex items-center justify-center transition-all shadow-md hover:-translate-y-1"
                title="Email: jainjatin386@gmail.com"
              >
                <Mail className="w-5 h-5" />
                <span className="absolute -bottom-8 px-2 py-0.5 rounded bg-[#12131A] text-white font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  Email
                </span>
              </a>

              {/* Phone Icon */}
              <a
                href="tel:+917466804158"
                className="group relative w-11 h-11 rounded-2xl bg-[#0F7A80] hover:bg-[#12131A] text-white flex items-center justify-center transition-all shadow-md hover:-translate-y-1"
                title="Phone: +91 7466804158"
              >
                <Phone className="w-5 h-5" />
                <span className="absolute -bottom-8 px-2 py-0.5 rounded bg-[#12131A] text-white font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  Phone
                </span>
              </a>

              {/* GitHub Icon */}
              <a
                href="https://github.com/jainjatin07"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 rounded-2xl bg-[#12131A] hover:bg-[#2E3597] text-white flex items-center justify-center transition-all shadow-md hover:-translate-y-1"
                title="GitHub: jainjatin07"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                <span className="absolute -bottom-8 px-2 py-0.5 rounded bg-[#12131A] text-white font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  GitHub
                </span>
              </a>

              {/* Instagram Icon */}
              <a
                href="https://www.instagram.com/jain_jatin_07/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-11 h-11 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white flex items-center justify-center transition-all shadow-md hover:-translate-y-1"
                title="Instagram: @jain_jatin_07"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                <span className="absolute -bottom-8 px-2 py-0.5 rounded bg-[#12131A] text-white font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  Instagram
                </span>
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
