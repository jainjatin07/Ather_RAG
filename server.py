import os
import sys
import base64
from datetime import datetime

# Ensure current directory is in python search path
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.insert(0, current_dir)

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agent import app as graph_app, reset_retriever
from build_index import main as build_index_main, index_single_document, delete_single_document_index
from config import DATA_PATH

api = FastAPI(title="Jatin Jain Portfolio RAG Assistant API")
app = api  # Alias for uvicorn server:app

# Enable CORS for frontend connection
api.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    thread_id: str = "chat-1"

class UploadDocRequest(BaseModel):
    filename: str
    contentBase64: str

@api.get("/")
async def root():
    return {"status": "ok", "message": "Jatin Jain Portfolio Assistant API is running"}

from langgraph.types import Command

@api.post("/api/chat")
async def chat(req: ChatRequest):
    user_input = req.message
    if not user_input or not user_input.strip():
        return {
            "reply": "Please provide a message.",
            "response": "Please provide a message.",
            "query_type": "OUT_OF_SCOPE",
            "rewritten_query": "",
            "guardrail_status": "SAFE",
            "sources": []
        }
    
    config = {
        "configurable": {
            "thread_id": req.thread_id
        }
    }
    
    try:
        is_resuming = False
        # 1. Check if thread is currently paused at a Human-in-the-Loop interrupt
        current_state = graph_app.get_state(config)
        if current_state.next and len(current_state.tasks) > 0 and len(current_state.tasks[0].interrupts) > 0:
            resume_keywords = ["yes", "no", "y", "n", "approve", "reject", "true", "false", "yes, use general llm", "yes, answer using general knowledge.", "no, do not use general knowledge.", "no, decline request"]
            if user_input.strip().lower() in resume_keywords:
                is_resuming = True
                result = graph_app.invoke(
                    Command(resume=user_input),
                    config=config
                )
            else:
                # User typed a new question instead of responding to the interrupt
                result = graph_app.invoke(
                    {"messages": [("user", user_input)]},
                    config=config
                )
        else:
            # Execute new message in state graph
            result = graph_app.invoke(
                {"messages": [("user", user_input)]},
                config=config
            )
            
        # 2. Check if execution paused at human_approval_node interrupt
        post_state = graph_app.get_state(config)
        if post_state.next and len(post_state.tasks) > 0 and len(post_state.tasks[0].interrupts) > 0:
            interrupt_val = post_state.tasks[0].interrupts[0].value
            msg = interrupt_val.get("message", "I couldn't find relevant information in the uploaded documents. Would you like me to answer using general knowledge?")
            return {
                "reply": msg,
                "response": msg,
                "query_type": "HUMAN_APPROVAL_REQUIRED",
                "interrupt": True,
                "interrupt_details": interrupt_val,
                "rewritten_query": result.get("rewritten_query", user_input) if isinstance(result, dict) else user_input,
                "guardrail_status": "SAFE",
                "sources": []
            }

        reply = result["messages"][-1].content
        retrieved_context = (
            result.get("retrieved_context")
            if (isinstance(result, dict) and result.get("retrieved_context"))
            else (post_state.values.get("retrieved_context", "") if post_state and hasattr(post_state, "values") and isinstance(post_state.values, dict) else "")
        )

        human_decision = (
            result.get("human_decision")
            if (isinstance(result, dict) and result.get("human_decision"))
            else (post_state.values.get("human_decision") if post_state and hasattr(post_state, "values") and isinstance(post_state.values, dict) else None)
        )

        retrieval_status = (
            result.get("retrieval_status")
            if (isinstance(result, dict) and result.get("retrieval_status"))
            else (post_state.values.get("retrieval_status") if post_state and hasattr(post_state, "values") and isinstance(post_state.values, dict) else None)
        )

        # Categorize query_type accurately per request
        if is_resuming:
            query_type = "GENERAL"
        elif retrieval_status == "RELEVANT" or (retrieved_context and len(retrieved_context.strip()) > 0 and retrieval_status != "NOT_RELEVANT"):
            query_type = "RAG"
        else:
            query_type = "GENERAL"

        rewritten_query = result.get("rewritten_query", user_input) if isinstance(result, dict) else user_input
        guardrail_status = result.get("guardrail_status", "SAFE") if isinstance(result, dict) else "SAFE"
        
        sources = []
        if query_type == "RAG":
            raw_sources = result.get("sources", []) if isinstance(result, dict) else []
            if not raw_sources and post_state and hasattr(post_state, "values") and isinstance(post_state.values, dict):
                raw_sources = post_state.values.get("sources", [])

            if raw_sources:
                for idx, s in enumerate(raw_sources):
                    fn = s.get("filename") or s.get("file_name") or s.get("source") or "Indexed Document"
                    fn = os.path.basename(str(fn))
                    page_val = s.get("page")
                    sources.append({
                        "id": f"src-{idx+1}",
                        "sourceDoc": fn,
                        "filename": fn,
                        "page": page_val if page_val is not None else 1,
                        "score": s.get("score", 0.95),
                        "preview": f"- {fn} (Page {page_val})" if page_val is not None else f"- {fn}"
                    })
            elif retrieved_context:
                import re
                doc_blocks = re.findall(r"Source\s*:\s*(.*?)\n\s*Page\s*:\s*(.*?)\n", retrieved_context)
                seen_pairs = set()
                for idx, (src_str, pg_str) in enumerate(doc_blocks):
                    fn = os.path.basename(src_str.strip()) or "Indexed Document"
                    pg = pg_str.strip()
                    try:
                        pg_num = int(pg)
                    except ValueError:
                        pg_num = 1
                    pair = (fn, pg_num)
                    if pair not in seen_pairs:
                        seen_pairs.add(pair)
                        sources.append({
                            "id": f"src-{len(sources)+1}",
                            "sourceDoc": fn,
                            "filename": fn,
                            "page": pg_num,
                            "score": 0.95,
                            "preview": f"- {fn} (Page {pg_num})"
                        })

        return {
            "reply": reply,
            "response": reply,
            "query_type": query_type,
            "rewritten_query": rewritten_query,
            "guardrail_status": guardrail_status,
            "retrieved_context": retrieved_context,
            "sources": sources
        }
    except Exception as e:
        print(f"Chat execution error: {e}")
        return {
            "reply": f"An error occurred while processing your query: {str(e)}",
            "response": f"An error occurred while processing your query: {str(e)}",
            "query_type": "ERROR",
            "rewritten_query": user_input,
            "guardrail_status": "ERROR",
            "sources": []
        }

@api.get("/api/list-docs")
@api.get("/api/documents")
async def list_documents():
    if not os.path.exists(DATA_PATH):
        os.makedirs(DATA_PATH, exist_ok=True)
        
    files = []
    for file in os.listdir(DATA_PATH):
        file_path = os.path.join(DATA_PATH, file)
        if os.path.isfile(file_path):
            stats = os.stat(file_path)
            files.append({
                "name": file,
                "filename": file,
                "sizeBytes": stats.st_size,
                "size": f"{round(stats.st_size / (1024 * 1024), 2)} MB" if stats.st_size > 1024*1024 else f"{round(stats.st_size / 1024, 1)} KB",
                "extension": os.path.splitext(file)[1],
                "updatedAt": datetime.fromtimestamp(stats.st_mtime).isoformat(),
                "modTime": datetime.fromtimestamp(stats.st_mtime).strftime("%Y-%m-%d %H:%M")
            })
    return {"files": files, "documents": files}

@api.post("/api/upload-doc")
async def upload_document(req: UploadDocRequest):
    if not req.filename or not req.contentBase64:
        raise HTTPException(status_code=400, detail="Missing filename or contentBase64")
    
    os.makedirs(DATA_PATH, exist_ok=True)
    safe_filename = os.path.basename(req.filename)
    target_path = os.path.join(DATA_PATH, safe_filename)
    
    file_bytes = base64.b64decode(req.contentBase64)
    with open(target_path, "wb") as f:
        f.write(file_bytes)
        
    try:
        index_single_document(target_path)
        reset_retriever()
    except Exception as e:
        print(f"Incremental indexing warning: {e}")

    return {
        "success": True,
        "filename": safe_filename,
        "path": target_path,
        "sizeBytes": len(file_bytes)
    }

@api.post("/api/reindex")
async def reindex():
    try:
        build_index_main()
        reset_retriever()
        return {"status": "ok", "message": "Index rebuilt successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Indexing failed: {str(e)}")

@api.delete("/api/documents/{filename}")
async def delete_document(filename: str):
    safe_filename = os.path.basename(filename)
    target_path = os.path.join(DATA_PATH, safe_filename)
    if os.path.exists(target_path):
        os.remove(target_path)
        print(f"\n[DELETE] Removed file {safe_filename} from {DATA_PATH}")

        try:
            delete_single_document_index(safe_filename)
            reset_retriever()
        except Exception as e:
            print(f"Selective index deletion warning: {e}")
        return {"success": True, "message": f"Deleted {safe_filename} and removed its indexes from vectorstore & bm25_store"}
    raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(api, host="0.0.0.0", port=8000)
