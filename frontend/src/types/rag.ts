export type QueryRoute = 'RAG' | 'OUT_OF_SCOPE' | 'BLOCKED' | 'GENERAL';

export type GuardrailStatus = 'ALLOW' | 'BLOCK';

export type IngestionStage = 'UPLOAD' | 'PARSE' | 'CLEAN' | 'CHUNK' | 'EMBED' | 'INDEX' | 'READY';

export type PipelineStage = 'HERO' | 'INGEST' | 'GUARDRAIL' | 'CLASSIFIER' | 'HYBRID_RETRIEVAL' | 'CHAT' | IngestionStage;

export type StageStatus = 'WAITING' | 'RUNNING' | 'COMPLETED' | 'SKIPPED' | 'BLOCKED' | 'FAILED';

export type ViewMode = 'USER' | 'ENGINEERING';

export interface UploadedDocument {
  id: string;
  filename: string;
  fileType: string;
  sizeBytes: number;
  pageCount?: number;
  status: 'UPLOADING' | 'INDEXED' | 'FAILED';
  uploadedAt: string;
  chunksCount?: number;
  rawText?: string;
  cleanText?: string;
  meta?: {
    filename: string;
    fileType: string;
    source: string;
    pageNumber: number;
    docId: string;
    chunkId: string;
    charCount: number;
    wordCount: number;
    textHash: string;
    indexedTimestamp: string;
    lastModified: string;
  };
}

export type DocumentItem = UploadedDocument;

export interface SourceReference {
  id: string;
  sourceDoc: string;
  page: number;
  score: number;
  preview: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  route?: QueryRoute;
  queryType?: QueryRoute;
  guardrailStatus?: GuardrailStatus;
  rewrittenQuery?: string;
  sources?: SourceReference[];
  timestamp: string;
}

export interface ChatResponse {
  reply: string;
  query_type: QueryRoute;
  guardrail_status?: GuardrailStatus;
  rewritten_query?: string;
  sources?: SourceReference[];
}

export interface PipelineTraceStep {
  id: string;
  stageName?: string;
  name?: string;
  status: StageStatus;
  latencyMs?: number;
  details?: string;
  subData?: Record<string, any>;
}

export type TraceStep = PipelineTraceStep;

export interface RetrievalCandidate {
  rank: number;
  score: number;
  sourceDoc: string;
  page: number;
  chunkId: string;
  preview: string;
  method: 'FAISS Semantic' | 'BM25 Lexical' | 'Cross-Encoder Reranked';
}

export type RetractedChunk = RetrievalCandidate;

export interface LiveMetrics {
  documentCount: number;
  chunkCount: number;
  candidatesRetrieved: number;
  rerankedContextChunks: number;
  retrievalLatencyMs: number;
  rerankingLatencyMs: number;
  generationLatencyMs: number;
  totalLatencyMs: number;
}
