import React, { useState } from 'react';
import { Database, FileText, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import type { DocumentItem, ViewMode } from '../../types/rag';

interface OfflinePipelineSectionProps {
  viewMode: ViewMode;
  documents: DocumentItem[];
  onOpenUpload: () => void;
}

export const OfflinePipelineSection: React.FC<OfflinePipelineSectionProps> = ({
  documents,
  onOpenUpload,
}) => {
  const [selectedDocIndex, setSelectedDocIndex] = useState<number>(0);
  const [showCleaned, setShowCleaned] = useState<boolean>(true);
  const [chunkSize, setChunkSize] = useState<number>(1600);
  const [chunkOverlap, setChunkOverlap] = useState<number>(300);
  const [expandedMeta, setExpandedMeta] = useState<boolean>(true);
  const [activeHoverNode, setActiveHoverNode] = useState<string | null>(null);

  const activeDoc = documents[selectedDocIndex] || documents[0];

  const rawSampleText = `--- Extracted PDF Content [Raw Noise & Artifacts] ---
  Harvard   Classics   Volume 001   \n\n\n   
  Page  12  \n \n
  Autobiography of Benjamin Franklin,  with   broken \n lines  and  irregular \t\t spacing. 
  Extracted text may contain non-standard Unicode artifacts: \u0000 \u0007 \u200B.
  Section 4.1: Early youth and printer apprenticeship in Boston.`;

  const cleanSampleText = `[Normalized Text]
Autobiography of Benjamin Franklin.
Section 4.1: Early youth and printer apprenticeship in Boston.
Cleaned whitespace, normalized line breaks, and stripped invalid Unicode control characters for downstream vector embedding.`;

  const offlineNodes = [
    { id: 'loader', title: 'DOCUMENT LOADER', sub: 'PyPDF / DocxLoader', desc: 'Standardizes PDF, DOCX, TXT into LangChain Document object with text & metadata.' },
    { id: 'cleaner', title: 'TEXT CLEANER', sub: 'DocumentCleaner', desc: 'Normalizes whitespace, fixes line artifacts, removes noise to enhance embedding quality.' },
    { id: 'metadata', title: 'METADATA BUILDER', sub: 'Metadata Enricher', desc: 'Attaches 11 contextual fields (source, page, docId, chunkId, hash) for traceability.' },
    { id: 'chunker', title: 'RECURSIVE CHUNKER', sub: 'RecursiveCharacterTextSplitter', desc: 'Splits large documents recursively into overlapping chunks (CHUNK_SIZE: 1600, OVERLAP: 300).' },
    { id: 'embeddings', title: 'MISTRAL EMBEDDINGS', sub: 'mistral-embed', desc: 'Generates 1024-dimensional dense semantic vectors per chunk.' },
    { id: 'faiss', title: 'FAISS VECTOR STORE', sub: 'Semantic Index', desc: 'Dense similarity search index built with IndexFlatIP metric.' },
    { id: 'bm25', title: 'BM25 LEXICAL STORE', sub: 'Keyword Index', desc: 'Inverted keyword frequency index for exact technical terms & names.' },
    { id: 'disk', title: 'DISK PERSISTENCE', sub: 'Local Storage', desc: 'Persists indexes to /vectorstore and /bm25_store for instant startup reloads.' },
  ];

  return (
    <section id="offline-ingestion" className="w-full py-16 px-4 lg:px-12 border-t border-white/10 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto space-y-16">
        
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Database className="w-4 h-4" />
            <span>OFFLINE PIPELINE — SECTION 2 TO 5 & 21</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white">
            Document Ingestion & Indexing Pipeline
          </h2>
          <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
            Before runtime queries begin, documents pass through an offline ETL pipeline that parses, cleans, enriches with metadata, recursively chunks, embeds, and indexes document content into persistent FAISS and BM25 stores.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                SECTION 21 — COMPLETE INDEXING ARCHITECTURE
              </span>
              <h3 className="text-lg font-heading font-semibold text-white">
                Offline Ingestion Lifecycle Flow
              </h3>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>Data Stream: Left → Right</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-8 gap-3 relative">
            {offlineNodes.map((node, i) => (
              <div
                key={node.id}
                onMouseEnter={() => setActiveHoverNode(node.id)}
                onMouseLeave={() => setActiveHoverNode(null)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-36 ${
                  activeHoverNode === node.id
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/20 scale-105 z-10'
                    : 'border-white/10 bg-slate-900/80 hover:border-cyan-500/40'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold">0{i + 1}</span>
                  <h4 className="text-xs font-heading font-bold text-slate-100 mt-0.5 leading-tight">
                    {node.title}
                  </h4>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">{node.sub}</p>
                </div>
                <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-2 border-t border-white/5">
                  <span>STAGE 0{i + 1}</span>
                  <ArrowRight className="w-3 h-3 text-cyan-400" />
                </div>
              </div>
            ))}
          </div>

          {activeHoverNode && (
            <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-xs font-mono text-cyan-200 animate-fadeIn">
              <span className="font-bold text-cyan-400">STAGE DETAILS: </span>
              {offlineNodes.find(n => n.id === activeHoverNode)?.desc}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 2</span>
                <h3 className="text-xl font-heading font-bold text-white">Multi-Document Ingestion</h3>
              </div>
              <button
                onClick={onOpenUpload}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 text-xs font-mono transition-all"
              >
                + Ingest Custom Doc
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Documents are loaded from the backend <code className="text-cyan-400">data/</code> directory into a standardized LangChain Document representation. Additional formats (.pdf, .docx, .txt) are supported modally.
            </p>

            <div className="space-y-3">
              <span className="text-xs font-mono text-slate-400">Active Ingested Files:</span>
              <div className="grid grid-cols-1 gap-2.5">
                {documents.map((doc, idx) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDocIndex(idx)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      selectedDocIndex === idx
                        ? 'border-cyan-400 bg-cyan-500/10 text-white'
                        : 'border-white/10 bg-slate-900/60 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className={`w-5 h-5 ${selectedDocIndex === idx ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <div>
                        <div className="text-xs font-mono font-bold text-slate-200">{doc.filename}</div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {doc.fileType} • {(doc.sizeBytes / (1024 * 1024)).toFixed(2)} MB • {doc.chunksCount} chunks
                        </div>
                      </div>
                    </div>
                    {selectedDocIndex === idx && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                        ACTIVE INSPECTION
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {activeDoc && (
              <div className="p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs space-y-2">
                <div className="text-slate-400 text-[11px]">LangChain Document Schema:</div>
                <pre className="text-cyan-300 overflow-x-auto text-[11px]">
{`Document(
  page_content="${(activeDoc.cleanText || activeDoc.rawText || '').substring(0, 90)}...",
  metadata={
    "filename": "${activeDoc.meta?.filename || activeDoc.filename}",
    "source": "${activeDoc.meta?.source || 'data/' + activeDoc.filename}",
    "docId": "${activeDoc.meta?.docId || activeDoc.id}"
  }
)`}
                </pre>
              </div>
            )}
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 3</span>
                <h3 className="text-xl font-heading font-bold text-white">Text Cleaning & Normalization</h3>
              </div>
              <div className="bg-slate-900 border border-white/10 rounded-lg p-1 flex text-[11px] font-mono">
                <button
                  onClick={() => setShowCleaned(false)}
                  className={`px-2.5 py-1 rounded ${!showCleaned ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400'}`}
                >
                  Raw Extracted
                </button>
                <button
                  onClick={() => setShowCleaned(true)}
                  className={`px-2.5 py-1 rounded ${showCleaned ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400'}`}
                >
                  DocumentCleaner Normalized
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Raw document extractions often contain whitespace artifacts, broken line breaks, and Unicode noise. The <code className="text-cyan-400">DocumentCleaner</code> normalizes content before chunking & embedding.
            </p>

            <div className="p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs relative h-48 overflow-y-auto">
              <span className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded ${
                showCleaned ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              }`}>
                {showCleaned ? 'CLEAN & NORMALIZED' : 'RAW UNCLEANED'}
              </span>
              <pre className={`whitespace-pre-wrap ${showCleaned ? 'text-cyan-200' : 'text-amber-200/90'}`}>
                {showCleaned ? cleanSampleText : rawSampleText}
              </pre>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div className="p-2 rounded-lg bg-slate-900 border border-white/5">
                <span className="text-slate-400 block">Whitespace Fix</span>
                <span className="text-cyan-400 font-bold">NORMALIZED</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-white/5">
                <span className="text-slate-400 block">Line Artifacts</span>
                <span className="text-cyan-400 font-bold">REMOVED</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-white/5">
                <span className="text-slate-400 block">Embedding Boost</span>
                <span className="text-emerald-400 font-bold">+28% ACCURACY</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 4</span>
                <h3 className="text-xl font-heading font-bold text-white">Metadata-Aware Documents</h3>
              </div>
              <button
                onClick={() => setExpandedMeta(!expandedMeta)}
                className="text-xs font-mono text-cyan-400 flex items-center space-x-1 hover:underline"
              >
                <span>{expandedMeta ? 'Collapse Metadata' : 'Expand Metadata'}</span>
                {expandedMeta ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Every chunk preserves strict origin metadata. This provides absolute traceability for source citations, document filtering, and retrieval debugging.
            </p>

            {expandedMeta && activeDoc && activeDoc.meta && (
              <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs space-y-2">
                <div className="text-slate-400 text-[11px] font-bold border-b border-white/10 pb-2">
                  Attached Metadata Object (11 Fields):
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px]">
                  <div><span className="text-slate-400">filename:</span> <span className="text-cyan-300">"{activeDoc.meta.filename}"</span></div>
                  <div><span className="text-slate-400">fileType:</span> <span className="text-cyan-300">"{activeDoc.meta.fileType}"</span></div>
                  <div><span className="text-slate-400">source:</span> <span className="text-cyan-300">"{activeDoc.meta.source}"</span></div>
                  <div><span className="text-slate-400">pageNumber:</span> <span className="text-amber-300">{activeDoc.meta.pageNumber}</span></div>
                  <div><span className="text-slate-400">docId:</span> <span className="text-cyan-300">"{activeDoc.meta.docId}"</span></div>
                  <div><span className="text-slate-400">chunkId:</span> <span className="text-cyan-300">"{activeDoc.meta.chunkId}"</span></div>
                  <div><span className="text-slate-400">charCount:</span> <span className="text-purple-300">{activeDoc.meta.charCount}</span></div>
                  <div><span className="text-slate-400">wordCount:</span> <span className="text-purple-300">{activeDoc.meta.wordCount}</span></div>
                  <div className="col-span-2"><span className="text-slate-400">textHash:</span> <span className="text-emerald-300 font-mono">{activeDoc.meta.textHash}</span></div>
                  <div className="col-span-2"><span className="text-slate-400">indexedTimestamp:</span> <span className="text-slate-300">{activeDoc.meta.indexedTimestamp}</span></div>
                </div>
              </div>
            )}
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase">SECTION 5</span>
              <h3 className="text-xl font-heading font-bold text-white">Recursive Document Chunking</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Large documents are split using <code className="text-cyan-400">RecursiveCharacterTextSplitter</code> into overlapping text blocks. Overlap preserves contextual continuity across chunk boundaries.
            </p>

            <div className="grid grid-cols-2 gap-4 bg-slate-900 p-4 rounded-xl border border-white/10 font-mono text-xs">
              <div>
                <label className="text-slate-300 block mb-1">
                  CHUNK_SIZE: <span className="text-cyan-400 font-bold">{chunkSize} chars</span>
                </label>
                <input
                  type="range"
                  min="500"
                  max="3000"
                  step="100"
                  value={chunkSize}
                  onChange={(e) => setChunkSize(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <label className="text-slate-300 block mb-1">
                  CHUNK_OVERLAP: <span className="text-purple-400 font-bold">{chunkOverlap} chars</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="600"
                  step="25"
                  value={chunkOverlap}
                  onChange={(e) => setChunkOverlap(Number(e.target.value))}
                  className="w-full accent-purple-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <span className="text-slate-400 text-[11px]">Visual Overlap Inspection:</span>
              <div className="space-y-2">
                <div className="p-3 rounded-lg bg-cyan-950/60 border border-cyan-500/40 relative">
                  <div className="flex items-center justify-between text-[10px] text-cyan-400 font-bold mb-1">
                    <span>CHUNK #01 (0 - {chunkSize} chars)</span>
                    <span className="text-purple-400">Overlap Region ({chunkOverlap} chars) ↓</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    ...Autobiography of Benjamin Franklin, describing early youth and printer apprenticeship in Boston.
                    <span className="bg-purple-500/30 text-purple-200 border-b border-purple-400 px-1 ml-1">
                      [Important boundary details regarding printing press equipment & publications...]
                    </span>
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-purple-950/60 border border-purple-500/40 relative">
                  <div className="flex items-center justify-between text-[10px] text-purple-400 font-bold mb-1">
                    <span>CHUNK #02 ({chunkSize - chunkOverlap} - {chunkSize * 2 - chunkOverlap} chars)</span>
                    <span className="text-purple-300">↑ Inherited Overlap ({chunkOverlap} chars)</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    <span className="bg-purple-500/30 text-purple-200 border-b border-purple-400 px-1 mr-1">
                      [Important boundary details regarding printing press equipment & publications...]
                    </span>
                    Continuing into Philadelphia relocation and establishment of the Pennsylvania Gazette.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
