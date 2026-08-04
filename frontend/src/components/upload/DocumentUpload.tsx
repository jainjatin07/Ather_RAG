import React, { useState } from 'react';
import { useSystem } from '../../store/systemStore';
import { UploadCloud, FileText, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

export const DocumentUpload: React.FC = () => {
  const { handleFileUpload, isUploading, documents, setStageIndex } = useSystem();
  const [dragActive, setDragActive] = useState<boolean>(false);

  const onFileSelected = async (file: File) => {
    await handleFileUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelected(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6 font-mono text-xs text-slate-100">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById('scene-upload-input')?.click()}
        className={`glass-panel rounded-3xl p-10 text-center border-2 border-dashed transition-all cursor-pointer backdrop-blur-2xl bg-slate-950/85 relative overflow-hidden ${
          dragActive
            ? 'border-cyan-400 bg-cyan-500/10 shadow-2xl shadow-cyan-500/20'
            : 'border-white/10 hover:border-cyan-500/50'
        }`}
      >
        <input
          id="scene-upload-input"
          type="file"
          accept=".pdf,.txt,.docx"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && onFileSelected(e.target.files[0])}
        />

        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-4">
          <UploadCloud className="w-7 h-7" />
        </div>

        <h3 className="text-base font-heading font-bold text-white mb-1">
          Drop your document here
        </h3>
        <p className="text-xs text-slate-400 mb-6 font-mono">
          PDF • DOCX • TXT
        </p>

        <button
          type="button"
          disabled={isUploading}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs transition-all shadow-xl shadow-cyan-500/20 flex items-center space-x-2 mx-auto"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 text-slate-950 animate-spin" />
              <span>INDEXING KNOWLEDGE...</span>
            </>
          ) : (
            <>
              <span>[ ADD KNOWLEDGE ]</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {documents.length > 0 && (
        <div className="glass-panel rounded-2xl p-5 border border-cyan-500/30 bg-slate-950/85 space-y-3 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-cyan-400 font-bold">KNOWLEDGE ADDED ({documents.length})</span>
            <button
              onClick={() => setStageIndex(12)}
              className="text-[10px] text-emerald-400 hover:underline flex items-center space-x-1 font-bold"
            >
              <span>Ask Questions Now →</span>
            </button>
          </div>

          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {documents.map((doc) => (
              <div key={doc.id} className="p-2.5 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-[11px]">
                <div className="flex items-center space-x-2 overflow-hidden">
                  <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-slate-200 truncate">{doc.filename}</span>
                </div>
                <div className="flex items-center space-x-1 text-emerald-400 font-bold text-[10px]">
                  <span>Ready</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
