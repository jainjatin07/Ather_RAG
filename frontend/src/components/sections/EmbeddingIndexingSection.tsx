import React, { useState } from 'react';
import { Cpu, HardDrive, CheckCircle2 } from 'lucide-react';
import { VectorSpaceCanvas } from '../3d/VectorSpaceCanvas';
import type { ViewMode } from '../../types/rag';

interface EmbeddingIndexingSectionProps {
  viewMode: ViewMode;
}

export const EmbeddingIndexingSection: React.FC<EmbeddingIndexingSectionProps> = () => {
  const [bm25QueryTerm, setBm25QueryTerm] = useState<string>('CGPA');

  const sampleBm25Chunks = [
    {
      id: 'chunk-51',
      doc: 'Academic_Portfolio.pdf',
      text: 'Final 8th semester cumulative grade point average (CGPA) was recorded at 9.42/10.0 with First Class Distinction honors.',
      matchedTerm: 'CGPA'
    },
    {
      id: 'chunk-18',
      doc: 'AQI_Project_Spec.pdf',
      text: 'Air Quality Index (AQI) prediction framework built with XGBoost and LSTM neural networks.',
      matchedTerm: 'AQI'
    },
    {
      id: 'chunk-09',
      doc: 'Attendance_Vision.pdf',
      text: 'Smart Attendance system deployed with OpenCV and ResNet facial embeddings.',
      matchedTerm: 'OpenCV'
    }
  ];

  return (
    <section id="vector-space" className="w-full py-16 px-4 lg:px-12 border-t border-white/10 bg-slate-950/80">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>EMBEDDINGS & DUAL RETRIEVAL INDEXES — SECTIONS 6 TO 8 & 20</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white">
            Mistral Embeddings, 3D FAISS & BM25 Stores
          </h2>
          <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
            The system creates two complementary indexes: a 3D FAISS vector store for high-dimensional semantic search and a BM25 inverted index for exact keyword matching. Both indexes are persisted locally to disk for instant startup.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-white/10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 6</span>
            <h3 className="text-xl font-heading font-bold text-white">Semantic Embeddings</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Text chunks pass through the <code className="text-cyan-400">mistral-embed</code> model to yield dense 1024-dimensional floating-point vector representations.
            </p>
            <div className="p-3 rounded-xl bg-slate-900 border border-white/10 font-mono text-xs space-y-1">
              <span className="text-slate-400 block text-[10px]">Model Spec:</span>
              <span className="text-cyan-300 font-bold block">mistral-embed (1024 dims)</span>
              <span className="text-slate-400 block text-[10px] pt-1">Distance Metric:</span>
              <span className="text-emerald-400 font-bold block">Cosine / Inner Product (IP)</span>
            </div>
          </div>

          <div className="lg:col-span-2 p-4 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-slate-400 text-[11px]">Dense Vector Representation:</span>
              <span className="text-cyan-400 text-[10px]">float32[1024]</span>
            </div>
            <pre className="text-cyan-300 overflow-x-auto text-[11px] leading-relaxed">
{`Vector Output: [
  0.124501, -0.782104,  0.341892,  0.091234,  0.672019,
 -0.004123,  0.419082, -0.198301,  0.881204, -0.312940,
  ... 1014 more dimensions ...
]`}
            </pre>
            <div className="text-[11px] text-slate-400 pt-2 border-t border-white/10">
              Dense vectors capture deep semantic context, enabling retrieval even when query vocabulary differs from source documents.
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 7</span>
              <h3 className="text-xl font-heading font-bold text-white">Semantic Search with FAISS (3D Space)</h3>
            </div>
            <span className="text-xs font-mono text-slate-400">Interactive WebGL Canvas</span>
          </div>

          <VectorSpaceCanvas />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 8</span>
                <h3 className="text-xl font-heading font-bold text-white">Keyword Retrieval with BM25</h3>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                LEXICAL SEARCH
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              While semantic vectors find contextual meaning, BM25 ensures exact matches for technical terminology, course codes, certificate names, and exact keywords.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-slate-400">Try Keyword Query:</span>
                {['CGPA', 'AQI', 'OpenCV'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setBm25QueryTerm(term)}
                    className={`px-2.5 py-1 rounded text-xs font-mono border transition-all ${
                      bm25QueryTerm === term
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                        : 'bg-slate-900 text-slate-400 border-white/10 hover:text-slate-200'
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {sampleBm25Chunks.map((chunk) => {
                  const hasMatch = chunk.matchedTerm === bm25QueryTerm;
                  return (
                    <div
                      key={chunk.id}
                      className={`p-3 rounded-xl border transition-all ${
                        hasMatch
                          ? 'border-emerald-500/40 bg-emerald-950/40'
                          : 'border-white/5 bg-slate-950/40 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                        <span>{chunk.doc} • {chunk.id}</span>
                        {hasMatch && <span className="text-emerald-400 font-bold">BM25 TERM MATCH</span>}
                      </div>
                      <p className="text-xs font-mono text-slate-200">
                        {hasMatch ? (
                          <span>
                            {chunk.text.split(bm25QueryTerm)[0]}
                            <mark className="bg-emerald-500 text-slate-950 font-bold px-1 rounded">
                              {bm25QueryTerm}
                            </mark>
                            {chunk.text.split(bm25QueryTerm)[1]}
                          </span>
                        ) : (
                          chunk.text
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 20</span>
                <h3 className="text-xl font-heading font-bold text-white">Persistent Retrieval Indexes</h3>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                FAISS and BM25 stores are serialized to disk under <code className="text-cyan-400">/vectorstore</code> and <code className="text-emerald-400">/bm25_store</code>. On application startup, <code className="text-purple-400">IndexLoader</code> checks disk cache to avoid expensive document re-indexing.
              </p>

              <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-2">
                  <div className="flex items-center space-x-2 text-cyan-400 font-bold">
                    <HardDrive className="w-4 h-4" />
                    <span>FAISS Store</span>
                  </div>
                  <div className="text-[11px] text-slate-400 space-y-1">
                    <div>Path: <span className="text-slate-200">vectorstore/</span></div>
                    <div>File: <span className="text-slate-200">index.faiss</span></div>
                    <div>Status: <span className="text-emerald-400 font-bold">PERSISTED</span></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                    <HardDrive className="w-4 h-4" />
                    <span>BM25 Store</span>
                  </div>
                  <div className="text-[11px] text-slate-400 space-y-1">
                    <div>Path: <span className="text-slate-200">bm25_store/</span></div>
                    <div>File: <span className="text-slate-200">bm25.pkl</span></div>
                    <div>Status: <span className="text-emerald-400 font-bold">PERSISTED</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Startup load latency reduced from ~12.5s to ~0.08s via serialized disk index cache.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
