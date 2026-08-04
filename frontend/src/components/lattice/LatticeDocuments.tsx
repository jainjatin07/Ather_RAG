import React, { useState, useEffect, useRef } from 'react';
import { FileText, Trash2, Upload, Database, RefreshCw, CheckCircle2 } from 'lucide-react';
import { ApiService } from '../../services/api';

interface DocItem {
  filename: string;
  size: string;
  modTime: string;
}

export const LatticeDocuments: React.FC = () => {
  const [documents, setDocuments] = useState<DocItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [deletingFile, setDeletingFile] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchDocs = async () => {
    setIsLoading(true);
    try {
      const docs = await ApiService.getDocuments();
      setDocuments(docs);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const [uploadStep, setUploadStep] = useState<string>('');

  const handleDelete = async (filename: string) => {
    setDeletingFile(filename);
    try {
      setUploadStep(`[SELECTIVE DELETION]: Purging ONLY vectors for "${filename}" from FAISS & BM25 stores...`);
      await ApiService.deleteDocument(filename);
      setDocuments(prev => prev.filter(doc => doc.filename !== filename));
      setUploadSuccess(`Selective deletion complete for "${filename}" (all other document indexes preserved)`);
      window.dispatchEvent(new Event('documentsUpdated'));
      setTimeout(() => setUploadSuccess(null), 4000);
    } catch (err) {
      console.error("Failed to delete document", err);
    } finally {
      setDeletingFile(null);
      setUploadStep('');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      setUploading(true);
      for (const file of files) {
        setUploadStep(`[INCREMENTAL INDEXING]: Uploading "${file.name}"...`);
        await new Promise(r => setTimeout(r, 400));

        setUploadStep(`[INCREMENTAL INDEXING]: Parsing & chunking "${file.name}"...`);
        await ApiService.uploadDocument(file);

        setUploadStep(`[INCREMENTAL INDEXING]: Embedding "${file.name}" (existing document indexes preserved)...`);
        await new Promise(r => setTimeout(r, 600));
      }
      setUploading(false);
      setUploadStep('');
      setUploadSuccess(`Incrementally indexed ${files.length} document(s) — added vectors to FAISS & BM25 without re-embedding existing files`);
      window.dispatchEvent(new Event('documentsUpdated'));
      setTimeout(() => setUploadSuccess(null), 4000);
      fetchDocs();
    }
  };

  return (
    <section className="py-24 bg-white border-t border-[#DEE0E8] relative overflow-hidden" id="documents">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#DEE0E8]">
          <div className="space-y-3">
            <div className="eyebrow font-mono text-xs uppercase text-[#2E3597] tracking-widest">
              KNOWLEDGE BASE DOCUMENT MANAGER
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-[#12131A]">
              Indexed Documents in RAG System
            </h2>
            <p className="text-sm sm:text-base text-[#565A68] font-sans max-w-2xl">
              Manage knowledge base files in <code className="font-mono text-xs bg-[#EAEBF7] text-[#2E3597] px-2 py-0.5 rounded">/data/</code>. Uploads use <b>Incremental Indexing</b> (embedding only new chunks without re-indexing existing files). Deletions perform <b>Selective Deletion</b> (purging target document vectors from FAISS & BM25 while preserving all other document indexes).
            </p>
          </div>

          {/* Upload Button */}
          <div className="flex items-center space-x-3">
            <input
              type="file"
              ref={fileInputRef}
              multiple
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
              onChange={handleFileUpload}
            />

            <button
              type="button"
              onClick={() => fetchDocs()}
              className="w-10 h-10 rounded-2xl bg-[#FAFAFB] border border-[#DEE0E8] hover:bg-[#EAEBF7] hover:border-[#2E3597] text-[#565A68] hover:text-[#2E3597] flex items-center justify-center transition-all"
              title="Refresh document list"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="px-5 py-2.5 rounded-2xl bg-[#2E3597] hover:bg-[#12131A] text-white text-xs font-sans font-semibold flex items-center space-x-2 transition-all shadow-md disabled:bg-[#C7CAD6]"
            >
              <Upload className="w-4 h-4" />
              <span>{uploading ? 'Uploading & Indexing...' : 'Upload New Document'}</span>
            </button>
          </div>
        </div>

        {/* ChatGPT / Gemini Style Live Embedding Status Banner */}
        {(uploading || uploadStep) && (
          <div className="p-4 bg-[#EAEBF7] border border-[#2E3597]/40 text-[#2E3597] rounded-2xl text-xs font-mono flex items-center space-x-3 shadow-sm animate-pulse">
            <RefreshCw className="w-4 h-4 text-[#2E3597] animate-spin shrink-0" />
            <div className="flex-1 truncate">
              <span className="font-bold uppercase tracking-wider">BUILD_INDEX:</span> {uploadStep || 'Processing embeddings...'}
            </div>
          </div>
        )}

        {/* Upload Success Alert */}
        {uploadSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-sans flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{uploadSuccess}</span>
          </div>
        )}

        {/* Documents Grid */}
        {isLoading ? (
          <div className="py-12 text-center font-mono text-xs text-[#8B8F9E] flex items-center justify-center space-x-2">
            <RefreshCw className="w-4 h-4 animate-spin text-[#2E3597]" />
            <span>Scanning backend /data/ folder for indexed files...</span>
          </div>
        ) : documents.length === 0 ? (
          <div className="py-16 text-center bg-[#FAFAFB] border border-dashed border-[#DEE0E8] rounded-3xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EAEBF7] text-[#2E3597] flex items-center justify-center mx-auto">
              <Database className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="font-heading font-bold text-[#12131A] text-base">No Documents Indexed Yet</p>
              <p className="text-xs text-[#565A68] font-sans">Upload PDF, DOCX, or TXT files to populate the RAG knowledge base.</p>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-xl bg-[#2E3597] text-white text-xs font-semibold shadow-sm"
            >
              Upload Document Now
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => {
              const ext = doc.filename.split('.').pop()?.toUpperCase() || 'DOC';
              const isDeleting = deletingFile === doc.filename;

              return (
                <div
                  key={doc.filename}
                  className={`bg-[#FAFAFB] border rounded-3xl p-5 transition-all duration-300 shadow-sm flex flex-col justify-between space-y-4 font-sans relative group ${
                    isDeleting ? 'border-red-300 bg-red-50/30 opacity-80' : 'border-[#DEE0E8] hover:border-[#2E3597] hover:bg-white'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold tracking-wider text-[#0F7A80] bg-[#E4F2F1] px-2.5 py-1 rounded-lg">
                        {ext} FILE
                      </span>
                      <span className="font-mono text-[11px] text-[#8B8F9E]">
                        {doc.size}
                      </span>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                        isDeleting ? 'bg-red-100 text-red-600' : 'bg-[#EAEBF7] text-[#2E3597]'
                      }`}>
                        {isDeleting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                      </div>
                      <div className="space-y-0.5 overflow-hidden">
                        <h4 className="font-heading font-bold text-sm text-[#12131A] truncate" title={doc.filename}>
                          {doc.filename}
                        </h4>
                        <p className="text-[11px] text-[#8B8F9E] font-mono">
                          {isDeleting ? 'Purging FAISS & BM25...' : `Indexed: ${doc.modTime}`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Status & Action Bar */}
                  <div className="pt-3 border-t border-[#DEE0E8] flex items-center justify-between">
                    <span className={`text-[11px] font-mono font-medium flex items-center space-x-1 ${
                      isDeleting ? 'text-red-600' : 'text-[#0F7A80]'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isDeleting ? 'bg-red-500 animate-ping' : 'bg-emerald-500'}`} />
                      <span>{isDeleting ? 'SELECTIVE PURGING...' : 'INCREMENTALLY INDEXED'}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleDelete(doc.filename)}
                      disabled={isDeleting}
                      className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 hover:border-red-600 text-xs font-semibold flex items-center space-x-1.5 transition-all disabled:opacity-50"
                      title="Delete from knowledge base and backend /data/ folder"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{isDeleting ? 'Purging...' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
