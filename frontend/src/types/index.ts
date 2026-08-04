export type SpatialStage =
  | '01_LANDSCAPE'
  | '02_INGESTION'
  | '03_CHUNKING'
  | '04_INDEXING'
  | '05_QUERY'
  | '06_GUARDRAIL'
  | '07_ROUTER'
  | '08_GENERAL_LLM'
  | '09_RAG_PATH'
  | '10_RERANKER'
  | '11_CONTEXT'
  | '12_LLM_CORE'
  | '13_CHAT';

export type QueryRoute = 'RAG' | 'GENERAL' | 'BLOCKED' | 'HUMAN_APPROVAL_REQUIRED';

export type GuardrailStatus = 'SAFE' | 'BLOCKED';

export interface UploadedDocument {
  id: string;
  filename: string;
  fileType: string;
  sizeBytes: number;
  status: 'UPLOADING' | 'PROCESSING' | 'INDEXED' | 'FAILED';
  uploadedAt: string;
  chunksCount?: number;
  rawText?: string;
  cleanText?: string;
}

export interface SourceReference {
  id: string;
  sourceDoc: string;
  filename?: string;
  page: number;
  score: number;
  preview: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  route?: QueryRoute;
  guardrailStatus?: GuardrailStatus;
  rewrittenQuery?: string;
  sources?: SourceReference[];
  timestamp: string;
  isInterrupt?: boolean;
  options?: string[];
}

export interface ChatRequest {
  message: string;
  thread_id: string;
}

export interface ChatResponse {
  answer: string;
  reply?: string;
  route: QueryRoute;
  query_type?: string;
  thread_id: string;
  guardrail_status?: GuardrailStatus;
  rewritten_query?: string;
  sources?: SourceReference[];
  isInterrupt?: boolean;
  options?: string[];
}

export interface PipelineState {
  activeStageIndex: number;
  activeStage: SpatialStage;
  threadId: string;
  activeRoute: QueryRoute;
  guardrailStatus: GuardrailStatus;
  documents: UploadedDocument[];
  isUploading: boolean;
  isExecuting: boolean;
}
