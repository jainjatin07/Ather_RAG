import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, FileText, Loader2, ArrowRight } from 'lucide-react';
import { RagApiService } from '../lib/api';
import type { UploadedDocument } from '../types/rag';

interface DocumentUploadProps {
  onUploadComplete: (doc: UploadedDocument) => void;
  onStartAsking: () => void;
}

export const DocumentUpload: React.FC<DocumentUploadProps> = ({
  onUploadComplete,
  onStartAsking,
}) => {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeDoc, setActiveDoc] = useState<UploadedDocument | null>(null);
  const [completedSteps, setCompletedSteps] = useState<{ uploaded: boolean; processed: boolean; indexed: boolean }>({
    uploaded: false,
    processed: false,
    indexed: false,
  });

  const handleProcessFile = async (file: File) => {
    setIsProcessing(true);
    setCompletedSteps({ uploaded: false, processed: false, indexed: false });

    try {
      // Step 1: Upload
      const result = await RagApiService.uploadDocument(file);
      setActiveDoc(result.document);
      setCompletedSteps(prev => ({ ...prev, uploaded: true }));
      await new Promise(r => setTimeout(r, 400));

      // Step 2: Process Text
      setCompletedSteps(prev => ({ ...prev, processed: true }));
      await new Promise(r => setTimeout(r, 500));

      // Step 3: Index Knowledge
      setCompletedSteps(prev => ({ ...prev, indexed: true }));
      await new Promise(r => setTimeout(r, 400));

      setIsProcessing(false);
      onUploadComplete(result.document);
    } catch (err) {
      setIsProcessing(false);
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
    <section id="upload-panel" className="w-full py-16 px-4 lg:px-12">
      <div className="max-w-xl mx-auto space-y-8">
        
        {/* Minimal Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-heading font-bold text-slate-100">Give AI your knowledge.</h2>
          <p className="text-xs text-slate-400 font-sans">
            Upload a document and ask questions directly from its contents.
          </p>
        </div>

        {/* Drag and Drop Upload Card */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('minimal-upload-input')?.click()}
          className={`glass-panel rounded-3xl p-10 text-center border transition-all duration-300 cursor-pointer backdrop-blur-xl bg-slate-950/70 ${
            dragActive
              ? 'border-cyan-400 bg-cyan-500/10 shadow-2xl shadow-cyan-500/20'
              : 'border-white/10 hover:border-cyan-500/40'
          }`}
        >
          <input
            id="minimal-upload-input"
            type="file"
            accept=".pdf,.txt,.docx"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleProcessFile(e.target.files[0])}
          />

          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-4">
            <UploadCloud className="w-7 h-7" />
          </div>

          <h3 className="text-base font-heading font-bold text-slate-200 mb-1">
            Drop your document here
          </h3>
          <p className="text-xs text-slate-400 font-mono mb-4">
            PDF • DOCX • TXT
          </p>

          <span className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-cyan-400 hover:bg-slate-850 transition-colors">
            Browse Files
          </span>
        </div>

        {/* Essential Processing Status Info */}
        {(isProcessing || activeDoc) && (
          <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 backdrop-blur-xl bg-slate-950/80 space-y-4 font-mono text-xs">
            <div className="flex items-center space-x-2 text-slate-300 border-b border-white/10 pb-3">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="font-bold">{activeDoc?.filename || 'Document'}</span>
            </div>

            <div className="space-y-2 text-slate-300">
              <div className="flex items-center space-x-2">
                {completedSteps.uploaded ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                )}
                <span>Document uploaded</span>
              </div>

              <div className="flex items-center space-x-2">
                {completedSteps.processed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className={`w-4 h-4 rounded-full border border-slate-700 ${completedSteps.uploaded ? 'border-cyan-400' : ''}`} />
                )}
                <span>Text processed</span>
              </div>

              <div className="flex items-center space-x-2">
                {completedSteps.indexed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className={`w-4 h-4 rounded-full border border-slate-700 ${completedSteps.processed ? 'border-cyan-400' : ''}`} />
                )}
                <span>Knowledge indexed</span>
              </div>
            </div>

            {completedSteps.indexed && (
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-emerald-400 font-bold">Your document is ready.</span>
                <button
                  onClick={onStartAsking}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center space-x-1.5"
                >
                  <span>Start Asking</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
