from config import (
    DATA_PATH,
    CHUNK_SIZE,
    CHUNK_OVERLAP,
    VECTORSTORE_PATH,
    BM25_PATH,
)

from ingestion.loader import DocumentLoader
from ingestion.cleaner import DocumentCleaner
from ingestion.metadata import MetadataBuilder

from chunking.recursive_chunker import RecursiveChunker

from embeddings.embedding_model import EmbeddingModel

from indexing.faiss_store import FAISSStore
from indexing.bm25_store import BM25Store


# =====================================================
# DOCUMENT LOADING
# =====================================================

def build_documents():

    print("\nLoading Documents...")

    loader = DocumentLoader(DATA_PATH)
    documents = loader.load()

    print(f"Loaded {len(documents)} documents.")

    processed = []

    print("\nCleaning Documents...")

    for document in documents:

        document.page_content = DocumentCleaner.clean(
            document.page_content
        )

        if not document.page_content.strip():
            continue

        processed.append(
            MetadataBuilder.build(document)
        )

    print(f"Processed {len(processed)} valid documents.")

    return processed


# =====================================================
# CHUNKING
# =====================================================

def build_chunks(documents):

    print("\nChunking Documents...")

    chunker = RecursiveChunker(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP,
    )

    chunks = chunker.split_documents(documents)

    chunks = [
        chunk
        for chunk in chunks
        if chunk.page_content.strip()
    ]

    print(f"Generated {len(chunks)} chunks.")

    return chunks


# =====================================================
# FAISS
# =====================================================

def build_faiss(chunks, force=False):

    print("\nBuilding FAISS Index...")

    embedding_model = EmbeddingModel()

    faiss_store = FAISSStore(
        embedding_model=embedding_model,
        index_path=VECTORSTORE_PATH,
    )

    if not force and faiss_store.exists():

        print("Existing FAISS Index Found.")
        print("Loading Existing FAISS Index...")

        return faiss_store.load()

    print("Generating Embeddings...")

    vectorstore = faiss_store.build(chunks)

    print("FAISS Index Created Successfully.")

    return vectorstore


# =====================================================
# BM25
# =====================================================

def build_bm25(chunks, force=False):

    print("\nBuilding BM25 Index...")

    bm25_store = BM25Store(
        index_path=BM25_PATH
    )

    if not force and bm25_store.exists():

        print("Existing BM25 Index Found.")
        print("Loading Existing BM25 Index...")

        return bm25_store.load()

    bm25 = bm25_store.build(chunks)

    print("BM25 Index Created Successfully.")

    return bm25


import os
import shutil

# =====================================================
# CLEAR INDEXES
# =====================================================

def clear_indexes():
    """Remove existing vectorstore and bm25_store folders when knowledge base is empty."""
    if os.path.exists(VECTORSTORE_PATH):
        shutil.rmtree(VECTORSTORE_PATH, ignore_errors=True)
        print("Cleared FAISS vectorstore index.")

    if os.path.exists(BM25_PATH):
        shutil.rmtree(BM25_PATH, ignore_errors=True)
        print("Cleared BM25 index.")


# =====================================================
# INCREMENTAL INDEXING & SELECTIVE DELETION
# =====================================================

def index_single_document(file_path: str):
    """
    Incrementally process and index a SINGLE uploaded document file.
    Does NOT re-embed or touch existing document indexes.
    """
    from langchain_community.document_loaders import PyMuPDFLoader, TextLoader, Docx2txtLoader, CSVLoader

    print(f"\n--- Incremental Document Indexing: {os.path.basename(file_path)} ---")
    ext = os.path.splitext(file_path)[1].lower()
    docs = []
    try:
        if ext == ".pdf":
            docs = PyMuPDFLoader(file_path).load()
        elif ext in [".txt", ".md"]:
            docs = TextLoader(file_path, encoding="utf-8").load()
        elif ext in [".docx", ".doc"]:
            docs = Docx2txtLoader(file_path).load()
        elif ext == ".csv":
            docs = CSVLoader(file_path).load()
    except Exception as e:
        print(f"Error loading {file_path}: {e}")
        return

    if not docs:
        print(f"No pages/content loaded from {file_path}")
        return

    processed = []
    for doc in docs:
        doc.page_content = DocumentCleaner.clean(doc.page_content)
        if doc.page_content.strip():
            processed.append(MetadataBuilder.build(doc))

    if not processed:
        print(f"No valid text content in {file_path}")
        return

    chunker = RecursiveChunker(chunk_size=CHUNK_SIZE, chunk_overlap=CHUNK_OVERLAP)
    chunks = chunker.split_documents(processed)
    chunks = [c for c in chunks if c.page_content.strip()]

    if not chunks:
        print(f"No valid chunks generated for {file_path}")
        return

    print(f"Generated {len(chunks)} new chunks for {os.path.basename(file_path)}.")

    # Incremental FAISS add
    embedding_model = EmbeddingModel()
    faiss_store = FAISSStore(embedding_model=embedding_model, index_path=VECTORSTORE_PATH)
    faiss_store.add_chunks(chunks)

    # Incremental BM25 add
    bm25_store = BM25Store(index_path=BM25_PATH)
    bm25_store.add_chunks(chunks)

    print(f"[OK] Incremental Indexing Complete for {os.path.basename(file_path)}")


def delete_single_document_index(filename: str):
    """
    Remove ONLY the target document's indexes from FAISS & BM25 stores,
    leaving all other documents untouched.
    """
    print(f"\n--- Selective Index Deletion: {filename} ---")
    embedding_model = EmbeddingModel()
    faiss_store = FAISSStore(embedding_model=embedding_model, index_path=VECTORSTORE_PATH)
    faiss_store.delete_document(filename)

    bm25_store = BM25Store(index_path=BM25_PATH)
    bm25_store.delete_document(filename)

    print(f"[OK] Selective Deletion Complete for {filename}")


# =====================================================
# MAIN
# =====================================================

def main():

    print("\n" + "=" * 80)
    print("PORTFOLIO RAG INDEX BUILDER")
    print("=" * 80)

    # Load + clean
    documents = build_documents()

    if not documents:
        print("\n[EMPTY] No valid documents found in data folder.")
        clear_indexes()
        print("\n" + "=" * 80)
        print("[OK] All Indexes Cleared (Knowledge Base is Empty)")
        print("=" * 80)
        return

    # Chunk
    chunks = build_chunks(documents)

    if not chunks:
        print("\n❌ No chunks generated.")
        clear_indexes()
        return

    # Build indexes
    build_faiss(chunks, force=True)

    build_bm25(chunks, force=True)

    print("\n" + "=" * 80)
    print("[OK] Indexing Completed Successfully")
    print("=" * 80)


# =====================================================
# ENTRY POINT
# =====================================================

if __name__ == "__main__":
    main()