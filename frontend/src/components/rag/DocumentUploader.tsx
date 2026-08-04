import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Loader2, Database } from 'lucide-react';
import { RagApiService } from '../../lib/api';
import type { UploadedDocument, PipelineStage } from '../../types/rag';

interface DocumentUploaderProps {
  onUploadComplete: (doc: UploadedDocument) => void;
}

export const DocumentUploader: React.FC<DocumentUploaderProps> = ({ onUploadComplete }) => {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [currentStage, setCurrentStage] = useState<PipelineStage>('UPLOAD');
  const [activeDoc, setActiveDoc] = useState<UploadedDocument | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stages: Array<{ stage: PipelineStage; label: string }> = [
    { stage: 'UPLOAD', label: 'UPLOAD' },
    { stage: 'PARSE', label: 'PARSE' },
    { stage: 'CLEAN', label: 'CLEAN' },
    { stage: 'CHUNK', label: 'CHUNK' },
    { stage: 'EMBED', label: 'EMBED' },
    { stage: 'INDEX', label: 'INDEX' },
    { stage: 'READY', label: 'READY' },
  ];

  const handleProcessFile = async (file: File) => {
    const validExts = ['.pdf', '.txt', '.docx'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    if (!validExts.includes(ext)) {
      setErrorMsg(`Unsupported file format (${ext}). Allowed formats: PDF, DOCX, TXT.`);
      return;
    }

    setErrorMsg(null);
    setIsProcessing(true);

    setCurrentStage('UPLOAD');
    await new Promise(r => setTimeout(r, 300));

    try {
      const result = await RagApiService.uploadDocument(file);
      setActiveDoc(result.document);

      setCurrentStage('PARSE');
      await new Promise(r => setTimeout(r, 400));

      setCurrentStage('CLEAN');
      await new Promise(r => setTimeout(r, 400));

      setCurrentStage('CHUNK');
      await new Promise(r => setTimeout(r, 500));

      setCurrentStage('EMBED');
      await new Promise(r => setTimeout(r, 500));

      setCurrentStage('INDEX');
      await new Promise(r => setTimeout(r, 500));

      setCurrentStage('READY');
      await new Promise(r => setTimeout(r, 400));

      setIsProcessing(false);
      onUploadComplete(result.document);
    } catch (err: any) {
      setIsProcessing(false);
      setErrorMsg(err.message || 'Failed to process document.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <section id="upload-section" className="w-full py-16 px-4 lg:px-12 border-t border-white/10 bg-slate-950/80">
      <div className="max-w-4xl mx-auto space-y-8">

        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Database className="w-4 h-4" />
            <span>3D DOCUMENT INGESTION CHAMBER</span>
          </div>
          <h2 className="text-3xl font-heading font-bold text-white">Drop your knowledge here</h2>
          <p className="text-xs font-mono text-slate-400">
            Upload documents to build your private FAISS + BM25 hybrid retrieval index.
          </p>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('knowledge-file-input-2')?.click()}
          className={`glass-panel rounded-2xl p-12 text-center border-2 border-dashed transition-all cursor-pointer relative overflow-hidden ${
            dragActive
              ? 'border-cyan-400 bg-cyan-500/10 shadow-2xl shadow-cyan-500/20'
              : 'border-white/10 hover:border-cyan-500/50 bg-slate-900/60'
          }`}
        >
          <input
            id="knowledge-file-input-2"
            type="file"
            accept=".pdf,.txt,.docx"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleProcessFile(e.target.files[0])}
          />
          
          <UploadCloud className="w-14 h-14 text-cyan-400 mx-auto mb-4 animate-bounce" style={{ animationDuration: '3s' }} />
          
          <h3 className="text-lg font-heading font-bold text-white mb-1">
            Drag and drop your file here, or <span className="text-cyan-400 underline">browse</span>
          </h3>
          <p className="text-xs text-slate-400 font-mono">
            Supported formats: PDF, DOCX, TXT (Directly indexes into backend /data/)
          </p>

          <div className="mt-6 flex justify-center items-center space-x-3 text-xs font-mono text-slate-400">
            <span className="px-2.5 py-1 rounded bg-slate-950 border border-white/10 text-cyan-300">PDF</span>
            <span className="px-2.5 py-1 rounded bg-slate-950 border border-white/10 text-blue-300">DOCX</span>
            <span className="px-2.5 py-1 rounded bg-slate-950 border border-white/10 text-emerald-300">TXT</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-300 flex items-center space-x-3">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {(isProcessing || activeDoc) && (
          <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span className="text-white font-bold">{activeDoc?.filename || 'Processing Document...'}</span>
              </div>
              <span className="text-slate-400">
                {activeDoc ? `${(activeDoc.sizeBytes / (1024 * 1024)).toFixed(2)} MB` : 'Ingesting...'}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center font-mono text-xs">
              {stages.map((stg, i) => {
                const stageIdx = stages.findIndex(s => s.stage === currentStage);
                const isPassed = i <= stageIdx;
                const isCurrent = i === stageIdx && isProcessing;

                return (
                  <div
                    key={stg.stage}
                    className={`p-2.5 rounded-xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                      isCurrent
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 animate-pulse shadow-lg shadow-cyan-500/20'
                        : isPassed
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-900/40 border-white/5 text-slate-600'
                    }`}
                  >
                    {isCurrent ? (
                      <Loader2 className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                    ) : isPassed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <span className="text-[10px] text-slate-600">0{i + 1}</span>
                    )}
                    <span className="text-[10px] font-bold">{stg.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
