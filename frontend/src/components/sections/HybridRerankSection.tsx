import React, { useState } from 'react';
import { GitMerge, ArrowDown } from 'lucide-react';
import type { ViewMode } from '../../types/rag';

interface HybridRerankSectionProps {
  viewMode: ViewMode;
}

export const HybridRerankSection: React.FC<HybridRerankSectionProps> = () => {
  const [simulatedRerank, setSimulatedRerank] = useState<boolean>(true);

  const initialCandidates = [
    { rank: 1, doc: 'Academic_Portfolio.pdf', text: 'Final 8th semester CGPA was 9.42 with honors.', faissScore: 0.92, bm25Score: 0.88, initialRank: 1, rerankScore: 0.97 },
    { rank: 2, doc: 'Academic_Portfolio.pdf', text: 'Transcripts for B.Tech Computer Engineering program.', faissScore: 0.89, bm25Score: 0.45, initialRank: 2, rerankScore: 0.94 },
    { rank: 3, doc: 'AQI_Project_Spec.pdf', text: 'AQI Machine Learning project technical summary.', faissScore: 0.76, bm25Score: 0.70, initialRank: 3, rerankScore: 0.42 },
    { rank: 4, doc: 'Attendance_Vision.pdf', text: 'Face recognition student attendance system.', faissScore: 0.71, bm25Score: 0.65, initialRank: 4, rerankScore: 0.38 },
    { rank: 5, doc: 'Academic_Portfolio.pdf', text: 'Graduation honors and Dean list awards.', faissScore: 0.68, bm25Score: 0.50, initialRank: 5, rerankScore: 0.89 },
    { rank: 6, doc: 'ML_Fundamentals.docx', text: 'Introduction to neural networks and gradient descent.', faissScore: 0.55, bm25Score: 0.12, initialRank: 6, rerankScore: 0.15 },
  ];

  return (
    <section className="w-full py-16 px-4 lg:px-12 border-t border-white/10 bg-slate-950/60">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <GitMerge className="w-4 h-4" />
            <span>HYBRID RETRIEVAL & RERANKING — SECTIONS 9, 10, 11 & 25</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white">
            Hybrid Split-Merge & Cross-Encoder Neural Reranking
          </h2>
          <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
            By combining FAISS (semantic) and BM25 (lexical) retrieval into a unified candidate pool, and re-evaluating candidate chunks with a Cross-Encoder neural model, the system achieves maximum retrieval precision before passing context to the LLM.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 9</span>
              <h3 className="text-xl font-heading font-bold text-white">Split-and-Merge Hybrid Retrieval</h3>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              TOP_K = 30 Candidates
            </span>
          </div>

          <div className="flex flex-col items-center space-y-6 py-4">
            <div className="px-6 py-3 rounded-xl bg-slate-900 border border-cyan-400 text-cyan-300 font-mono text-xs font-bold shadow-lg shadow-cyan-500/20">
              USER QUERY: "What was his 8th semester CGPA?"
            </div>

            <div className="w-full max-w-xl flex justify-between items-center text-xs font-mono text-slate-400 px-12">
              <div className="flex flex-col items-center">
                <span className="text-cyan-400">↙ FAISS Semantic Path</span>
                <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" style={{ animationDuration: '2s' }} />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-emerald-400">↘ BM25 Lexical Path</span>
                <ArrowDown className="w-4 h-4 text-emerald-400 animate-bounce" style={{ animationDuration: '2s' }} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
              <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 font-mono text-xs space-y-2 text-center">
                <span className="font-bold text-cyan-400 block">FAISS Semantic Search</span>
                <p className="text-[11px] text-slate-300">Retrieves top 15 chunks based on dense vector inner-product similarity.</p>
                <span className="inline-block text-[10px] text-cyan-300 bg-cyan-500/20 px-2 py-0.5 rounded">15 Candidates</span>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 font-mono text-xs space-y-2 text-center">
                <span className="font-bold text-emerald-400 block">BM25 Lexical Search</span>
                <p className="text-[11px] text-slate-300">Retrieves top 15 chunks based on exact keyword term frequency (TF-IDF/BM25).</p>
                <span className="inline-block text-[10px] text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded">15 Candidates</span>
              </div>
            </div>

            <div className="w-full max-w-xl flex flex-col items-center text-xs font-mono text-purple-400">
              <ArrowDown className="w-5 h-5 animate-pulse" />
              <span className="font-bold">DEDUPLICATED CANDIDATE MERGE POOL (TOP_K = 30)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 10</span>
                <h3 className="text-xl font-heading font-bold text-white">Cross-Encoder Neural Reranking</h3>
              </div>
              <button
                onClick={() => setSimulatedRerank(!simulatedRerank)}
                className="px-3 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-xs"
              >
                {simulatedRerank ? 'Reranked View' : 'Initial Retrieval View'}
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Model: <code className="text-purple-400">cross-encoder/ms-marco-MiniLM-L-6-v2</code>. Unlike bi-encoders, the Cross-Encoder evaluates <code className="text-cyan-400">Query + Candidate</code> together in a single neural forward pass.
            </p>

            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between text-[11px] text-slate-400 px-2">
                <span>CANDIDATE CHUNK</span>
                <span>{simulatedRerank ? 'FINAL RERANK SCORE (FINAL_K=5)' : 'INITIAL RETRIEVAL RANK'}</span>
              </div>

              {(simulatedRerank
                ? [...initialCandidates].sort((a, b) => b.rerankScore - a.rerankScore)
                : initialCandidates
              ).slice(0, 5).map((cand, idx) => (
                <div
                  key={cand.rank}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                    idx < 3 ? 'border-purple-500/40 bg-purple-950/30' : 'border-white/10 bg-slate-900/60'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-purple-400 font-bold">#{idx + 1}</span>
                      <span className="text-slate-200 font-bold">{cand.doc}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{cand.text}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-cyan-400 font-bold block text-sm">
                      {simulatedRerank ? cand.rerankScore.toFixed(2) : `Rank #${cand.initialRank}`}
                    </span>
                    <span className="text-[9px] text-slate-500">
                      {simulatedRerank ? 'Cross-Encoder' : 'FAISS+BM25'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 25 & 11</span>
                <h3 className="text-xl font-heading font-bold text-white">Dynamic Context Construction</h3>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                The top-ranked candidate chunks are formatted into a structured LLM context block by <code className="text-cyan-400">ContextBuilder</code>.
              </p>

              <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs space-y-2">
                <div className="text-slate-400 text-[11px] font-bold border-b border-white/10 pb-2 flex justify-between">
                  <span>Structured LLM Context Payload:</span>
                  <span className="text-cyan-400">Tokens: ~420</span>
                </div>
                <pre className="text-cyan-200 text-[11px] whitespace-pre-wrap overflow-x-auto">
{`--- RETRIEVED CONTEXT START ---
[Doc 1 | Page 24 | Chunk #51 | Score: 0.97]
"Final 8th semester cumulative grade point average (CGPA) was recorded at 9.42/10.0 with First Class Distinction honors."

[Doc 2 | Page 25 | Chunk #52 | Score: 0.94]
"Transcripts for B.Tech Computer Engineering program."
--- RETRIEVED CONTEXT END ---`}
                </pre>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-center pt-2">
              <div className="p-2 rounded-lg bg-slate-900 border border-cyan-500/30">
                <span className="text-cyan-400 font-bold block">FAISS</span>
                <span className="text-slate-400">Finds similar meaning</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-emerald-500/30">
                <span className="text-emerald-400 font-bold block">BM25</span>
                <span className="text-slate-400">Finds exact terms</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-purple-500/30">
                <span className="text-purple-400 font-bold block">Reranker</span>
                <span className="text-slate-400">Selects best answer</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
