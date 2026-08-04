import pickle
from pathlib import Path

from rank_bm25 import BM25Okapi


class BM25Store:

    def __init__(self, index_path="bm25_store"):

        self.index_path = Path(index_path)

    @staticmethod
    def preprocess(text: str):

        return text.lower().split()

    def exists(self):

        return (

            self.index_path.exists()

            and

            (self.index_path / "bm25.pkl").exists()

        )

    def build(self, chunks):

        print("\nBuilding BM25 Index...")

        corpus = [

            self.preprocess(chunk.page_content)

            for chunk in chunks

        ]

        bm25 = BM25Okapi(corpus)

        payload = {

            "bm25": bm25,

            "documents": chunks

        }

        self.index_path.mkdir(

            parents=True,

            exist_ok=True

        )

        with open(

            self.index_path / "bm25.pkl",

            "wb"

        ) as f:

            pickle.dump(payload, f)

        return payload

    def load(self):

        print("\nLoading Existing BM25 Index...")

        with open(

            self.index_path / "bm25.pkl",

            "rb"

        ) as f:

            return pickle.load(f)

    def add_chunks(self, new_chunks):
        """Incrementally add new document chunks to BM25 index."""
        if not self.exists():
            return self.build(new_chunks)

        payload = self.load()
        existing_chunks = payload.get("documents", [])
        all_chunks = existing_chunks + new_chunks

        corpus = [self.preprocess(chunk.page_content) for chunk in all_chunks]
        bm25 = BM25Okapi(corpus)

        updated_payload = {
            "bm25": bm25,
            "documents": all_chunks
        }

        self.index_path.mkdir(parents=True, exist_ok=True)
        with open(self.index_path / "bm25.pkl", "wb") as f:
            pickle.dump(updated_payload, f)

        print(f"[BM25] Incrementally added {len(new_chunks)} new chunks to BM25 index.")
        return updated_payload

    def delete_document(self, filename: str):
        """Remove ONLY document chunks corresponding to target filename from BM25 index."""
        if not self.exists():
            return None

        payload = self.load()
        existing_chunks = payload.get("documents", [])

        remaining_chunks = []
        removed_count = 0
        for chunk in existing_chunks:
            meta = chunk.metadata or {}
            fn = meta.get("file_name") or meta.get("filename") or meta.get("source") or ""
            if Path(str(fn)).name == filename or filename in str(fn):
                removed_count += 1
            else:
                remaining_chunks.append(chunk)

        if removed_count > 0:
            print(f"\n[BM25] Deleting {removed_count} chunks for document '{filename}'...")
            if remaining_chunks:
                corpus = [self.preprocess(chunk.page_content) for chunk in remaining_chunks]
                bm25 = BM25Okapi(corpus)
                updated_payload = {
                    "bm25": bm25,
                    "documents": remaining_chunks
                }
                with open(self.index_path / "bm25.pkl", "wb") as f:
                    pickle.dump(updated_payload, f)
            else:
                bm25_file = self.index_path / "bm25.pkl"
                if bm25_file.exists():
                    bm25_file.unlink()
            print(f"[BM25] Deleted {filename} chunks successfully.")
        else:
            print(f"[BM25] No chunks found for {filename}.")

        return payload