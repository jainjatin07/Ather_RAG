import React, { useState } from 'react';
import { FileText, CheckCircle2, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import type { UploadedDocument } from '../types/rag';

interface DocumentIndicatorProps {
  documents: UploadedDocument[];
  onOpenUpload: () => void;
}

export const DocumentIndicator: React.FC<DocumentIndicatorProps> = ({
  documents,
  onOpenUpload,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  if (documents.length === 0) return null;

  return (
    <div className="relative">
      {/* Pill Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center space-x-2 shadow-lg hover:border-cyan-400 transition-all"
      >
        <FileText className="w-3.5 h-3.5 text-cyan-400" />
        <span>📄 {documents.length} {documents.length === 1 ? 'document' : 'documents'} connected</span>
        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {/* Connected Knowledge Drawer */}
      {isOpen && (
        <div className="absolute top-9 left-0 z-30 w-72 p-4 rounded-2xl glass-panel border border-white/10 shadow-2xl backdrop-blur-xl space-y-3 animate-fadeIn font-mono text-xs">
          <div className="flex items-center justify-between text-slate-300 font-bold border-b border-white/10 pb-2">
            <span>Connected Knowledge</span>
            <span className="text-[10px] text-cyan-400 font-normal">{documents.length} Ready</span>
          </div>

          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-white/5">
                <div className="flex items-center space-x-2 overflow-hidden">
                  <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="text-slate-200 text-[11px] truncate">{doc.filename}</span>
                </div>
                <div className="flex items-center space-x-1 text-emerald-400 text-[10px] font-bold shrink-0">
                  <span>Ready</span>
                  <CheckCircle2 className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => { setIsOpen(false); onOpenUpload(); }}
            className="w-full py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 text-xs font-mono transition-all flex items-center justify-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Upload another document</span>
          </button>
        </div>
      )}
    </div>
  );
};
