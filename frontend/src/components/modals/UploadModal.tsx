import React, { useState } from 'react';
import { X, UploadCloud, FileText, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import type { DocumentItem } from '../../types/rag';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (newDoc: DocumentItem) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUploadSuccess }) => {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const processFile = async (file: File) => {
    const validExtensions = ['.pdf', '.txt', '.docx'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    if (!validExtensions.includes(ext)) {
      setErrorMsg(`Unsupported file type (${ext}). Please upload .pdf, .txt, or .docx.`);
      return;
    }

    setUploading(true);
    setErrorMsg(null);
    setStatusMsg(`Uploading ${file.name} to backend /data/ directory...`);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const result = e.target?.result as string;
        const base64Content = result.split(',')[1] || result;

        const res = await fetch('/api/upload-doc', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            contentBase64: base64Content,
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({ error: 'Upload failed' }));
          throw new Error(errData.error || 'Failed to upload document');
        }

        const newDoc: DocumentItem = {
          id: `doc-${Date.now()}`,
          filename: file.name,
          fileType: ext.replace('.', '').toUpperCase(),
          sizeBytes: file.size,
          status: 'INDEXED',
          rawText: `[Ingested File: ${file.name}]\nSample parsed textual content automatically passed to DocumentCleaner and MetadataBuilder...`,
          cleanText: `[Ingested File: ${file.name}]\nSample parsed textual content automatically passed to DocumentCleaner and MetadataBuilder...`,
          chunksCount: Math.ceil(file.size / 1600) || 5,
          meta: {
            filename: file.name,
            fileType: ext.replace('.', '').toUpperCase(),
            source: `data/${file.name}`,
            pageNumber: 1,
            docId: `doc-${Math.floor(Math.random() * 90000 + 10000)}`,
            chunkId: `chunk-001`,
            charCount: file.size,
            wordCount: Math.floor(file.size / 6),
            textHash: `sha256_${Math.random().toString(36).substring(2, 12)}`,
            indexedTimestamp: new Date().toISOString(),
            lastModified: new Date(file.lastModified).toISOString()
          },
          uploadedAt: new Date().toLocaleTimeString()
        };

        setStatusMsg(`Successfully uploaded ${file.name} to /data/! Indexes updated.`);
        onUploadSuccess(newDoc);

        setTimeout(() => {
          setUploading(false);
          setStatusMsg(null);
          onClose();
        }, 1200);
      };

      reader.readAsDataURL(file);
    } catch (err: any) {
      setUploading(false);
      setErrorMsg(err.message || 'Upload failed');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl glass-panel rounded-2xl p-6 border border-cyan-500/30 shadow-2xl shadow-cyan-500/10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-white">Ingest Custom Documents</h3>
            <p className="text-xs text-slate-400 font-mono">
              Upload PDF, TXT, or DOCX directly into backend <code className="text-cyan-400">data/</code> directory
            </p>
          </div>
        </div>

        {/* Drag & Drop Area */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
            dragActive
              ? 'border-cyan-400 bg-cyan-500/10'
              : 'border-slate-700 hover:border-cyan-500/50 bg-slate-900/50'
          }`}
          onClick={() => document.getElementById('file-upload-input')?.click()}
        >
          <input
            id="file-upload-input"
            type="file"
            accept=".pdf,.txt,.docx"
            className="hidden"
            onChange={handleFileChange}
          />
          <FileText className="w-12 h-12 text-slate-500 mx-auto mb-3 animate-bounce" />
          <p className="text-sm font-medium text-slate-200 mb-1">
            Drag and drop your file here, or <span className="text-cyan-400 underline">browse</span>
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Supported formats: PDF, DOCX, TXT (Max 50MB)
          </p>
        </div>

        {/* Status Messages */}
        {uploading && (
          <div className="mt-4 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center space-x-3 text-xs text-cyan-300 font-mono">
            <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center space-x-3 text-xs text-red-300 font-mono">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Workflow Info Footer */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Target Directory: <code className="text-slate-200">/data/</code></span>
          <div className="flex items-center space-x-1 text-cyan-400">
            <span>Loader → Cleaner → Chunker → Indexer</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};
