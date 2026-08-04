# 🚀 Production Hybrid RAG & LangGraph AI Assistant

An enterprise-grade **Production Hybrid Retrieval-Augmented Generation (RAG) System** built with **LangGraph**, **FAISS**, **BM25**, **Cross-Encoder Reranking**, and **FastAPI**, featuring an ultra-modern, interactive **React + TypeScript + TailwindCSS** 3D web interface.

Created and designed by **Jatin Jain** ([Portfolio](https://portfoliojatinjain.netlify.app/) | [Email](mailto:jainjatin386@gmail.com)).

---

## ✨ Key Features

### 🔍 1. Production Hybrid Retrieval Pipeline
- **Dense Vector Search (FAISS)**: Captures deep semantic meaning using Mistral Embeddings (1024D).
- **Sparse Lexical Search (BM25)**: Captures exact keyword matches, technical terms, names, and numbers.
- **Reciprocal Rank Fusion (RRF)**: Merges dense and sparse search candidate ranks into a unified score.
- **Cross-Encoder Reranking**: Re-ranks top candidates using `cross-encoder/ms-marco-MiniLM-L-6-v2` for maximum precision.

### ⚡ 2. Incremental Indexing & Selective Deletion
- **Incremental Add**: Uploading a new document embeds *only* the new document chunks without touching or re-embedding existing files.
- **Selective Purge**: Deleting a document removes *only* its vectors from FAISS docstore and chunks from BM25 store, preserving all other document indexes intact.

### 🤖 3. Stateful LangGraph Agent & Routing
- **Query Rewriter Node**: Transforms conversational user inputs into optimized standalone search queries.
- **Guardrail Node**: Intercepts prompt injections, system key leaks, and unsafe instructions.
- **Relevance Evaluator**: Assesses retrieved context quality before calling the response LLM.
- **Human-in-the-Loop Interrupts**: Asks for user approval before falling back to General LLM when documents do not contain relevant information.

### 🎨 4. Premium Interactive Frontend UI
- **Dynamic 3D Tag Card**: Real-time 3D card stack showing active indexed documents, file extensions, and indexing status.
- **Source Citation Chips**: Displays exact document name and page number (`Cited: 001_Harvard_Classics.pdf Pg 88`) for every grounded RAG answer.
- **Clickable Hyperlinks**: Formatted Markdown links and raw URLs render as interactive, clickable links (`target="_blank"`).
- **Clean Document Layout**: Minimalist ChatGPT/Gemini style message flow without clunky chat bubble wrappers.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, TailwindCSS, Framer Motion, Lucide Icons |
| **Backend API** | Python 3.10, FastAPI, Uvicorn |
| **Agent Core** | LangGraph, LangChain Core |
| **Vector Store** | FAISS (Facebook AI Similarity Search) |
| **Lexical Store** | BM25 (Rank-BM25) |
| **Embeddings** | Mistral Embeddings (`mistral-embed`) |
| **Reranker** | Cross-Encoder (`ms-marco-MiniLM-L-6-v2`) |
| **LLM Provider** | Codestral / Mistral AI / Gemini / Groq |

---

## 📐 Architecture & Pipeline Workflow

```
[ User Input ]
      │
      ▼
[ Guardrail Node ] ──(Unsafe)──► [ Security Block ]
      │ (Safe)
      ▼
[ Knowledge Base Check ]
      │
      ├──► (Creator / General Query) ──► [ General LLM Node ]
      │
      ▼ (Document Query)
[ Query Rewriter Node ]
      │
      ▼
[ Hybrid Retriever ] ──► FAISS (Dense) + BM25 (Sparse)
      │
      ▼
[ RRF Fusion & Cross-Encoder Reranker ]
      │
      ▼
[ Relevance Evaluator Node ]
      │
      ├── (Relevant) ────► [ RAG Response Node ] ──► [ Answer + Source Chips ]
      │
      └── (Not Relevant) ──► [ Human-in-the-Loop Interrupt ] ──► [ User Approval ]
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Python 3.10+** installed
- **Node.js 18+** & `npm` installed
- **API Keys**: Mistral AI, Gemini, or Groq API Key

---

### 2. Backend Setup

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# Create and activate virtual environment
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On Linux/macOS:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Create a `.env` file in the root directory:

```env
MISTRAL_API_KEY=your_mistral_api_key
GOOGLE_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

Run the backend API server:

```bash
python server.py
```
The FastAPI server runs at `http://localhost:8000`.

---

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start local development server
npm run dev
```
The web application runs at `http://localhost:5173`.

To build the frontend for production:

```bash
npm run build
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/chat` | Main stateful chat endpoint returning RAG / General answers and source citations |
| `GET` | `/api/documents` | List all indexed documents in the `/data/` knowledge base |
| `POST` | `/api/upload-doc` | Upload a new document and perform **Incremental Indexing** |
| `DELETE` | `/api/documents/{filename}` | Delete a document and perform **Selective Index Purging** |
| `POST` | `/api/reindex` | Trigger a full index rebuild across all `/data/` documents |

---

## 🌐 Deployment Instructions

### Deploying Backend (Render / Railway / Docker)

- **Render**: Connect repository, set build command `pip install -r requirements.txt`, start command `uvicorn server:app --host 0.0.0.0 --port $PORT`, and set environment variables.
- **Docker**:
  ```bash
  docker build -t rag-assistant .
  docker run -d -p 8000:8000 -e MISTRAL_API_KEY="your_key" rag-assistant
  ```

### Deploying Frontend (Vercel / Netlify)

- Connect repository, set root directory `frontend`, build command `npm run build`, output directory `frontend/dist`, and environment variable `VITE_API_BASE_URL=https://your-backend-url/api`.

---

## 👤 Author & Contact

**Jatin Jain**  
- **Portfolio**: [https://portfoliojatinjain.netlify.app/](https://portfoliojatinjain.netlify.app/)
- **Email**: [jainjatin386@gmail.com](mailto:jainjatin386@gmail.com)

---

*Built with precision, stateful agentic workflows, and modern web design.*
