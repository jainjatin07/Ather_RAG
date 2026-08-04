import React, { useState } from 'react';
import { Eye, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import type { RetractedChunk } from '../../types/rag';

interface RetrievalInspectorSectionProps {
  retrievedChunks: RetractedChunk[];
}

export const RetrievalInspectorSection: React.FC<RetrievalInspectorSectionProps> = ({ retrievedChunks }) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const defaultChunks: RetractedChunk[] = [
    {
      rank: 1,
      score: 0.97,
      sourceDoc: 'Academic_Portfolio.pdf',
      page: 24,
      chunkId: 'chunk-051',
      preview: 'Final 8th semester cumulative grade point average (CGPA) was recorded at 9.42/10.0 with First Class Distinction honors.',
      method: 'Cross-Encoder Reranked'
    },
    {
      rank: 2,
      score: 0.94,
      sourceDoc: 'Academic_Portfolio.pdf',
      page: 25,
      chunkId: 'chunk-052',
      preview: 'Transcripts for B.Tech Computer Engineering program including advanced coursework in Artificial Intelligence, Distributed Systems, and Database Management.',
      method: 'FAISS Semantic'
    },
    {
      rank: 3,
      score: 0.89,
      sourceDoc: 'Academic_Portfolio.pdf',
      page: 26,
      chunkId: 'chunk-053',
      preview: 'Graduation honors, Dean List awards, and university academic scholarship recognitions.',
      method: 'BM25 Lexical'
    }
  ];

  const chunksToDisplay = retrievedChunks.length > 0 ? retrievedChunks : defaultChunks;

  return (
    <section id="retrieval-inspector" className="w-full py-12 px-4 lg:px-12 border-t border-white/10 bg-slate-950/90">
      <div className="max-w-7xl mx-auto space-y-6">

        <div
          onClick={() => setIsOpen(!isOpen)}
          className="glass-panel rounded-2xl p-5 border border-cyan-500/30 flex items-center justify-between cursor-pointer hover:border-cyan-400 transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">SECTION 24</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                  DEVELOPER INSPECTOR
                </span>
              </div>
              <h3 className="text-lg font-heading font-bold text-white">
                Retrieval Observability & Chunk Inspection ({chunksToDisplay.length} Retrieved Chunks)
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
            <span>{isOpen ? 'Hide Inspector' : 'Expand Inspector'}</span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </div>

        {isOpen && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {chunksToDisplay.map((chunk) => (
              <div
                key={chunk.chunkId}
                className="glass-panel rounded-2xl p-5 border border-white/10 space-y-4 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-xs">
                    <span className="text-cyan-400 font-bold text-sm">Rank #{chunk.rank}</span>
                    <div className="flex items-center space-x-1.5 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                      <span className="text-[10px] text-slate-400">Score:</span>
                      <span className="text-cyan-300 font-bold">{chunk.score.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-1 font-mono text-[11px]">
                    <div className="flex items-center space-x-1.5 text-slate-300">
                      <FileText className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="font-bold truncate">{chunk.sourceDoc}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400 text-[10px]">
                      <span>Page: <code className="text-slate-200">{chunk.page}</code></span>
                      <span>Chunk ID: <code className="text-slate-200">{chunk.chunkId}</code></span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-white/5 font-mono text-[11px] text-slate-300 leading-relaxed">
                    "{chunk.preview}"
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-400">Method:</span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                    {chunk.method}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
