from retrieval.dense_retriever import DenseRetriever
from retrieval.sparse_retriever import SparseRetriever
from retrieval.fusion import ReciprocalRankFusion
from retrieval.reranker import Reranker


class HybridRetriever:

    def __init__(
        self,
        faiss_store,
        bm25_store,
        top_k=20,
    ):

        self.dense = DenseRetriever(
            faiss_store,
            top_k
        )

        self.sparse = SparseRetriever(
            bm25_store,
            top_k
        )

        self.fusion = ReciprocalRankFusion()

        self.reranker = Reranker()


    def retrieve(
        self,
        query
    ):

        # ==========================================
        # DENSE RETRIEVAL - FAISS
        # ==========================================

        dense = self.dense.retrieve(
            query
        )

        print(f"Dense Retrieval: {len(dense)} results")


        # ==========================================
        # SPARSE RETRIEVAL - BM25
        # ==========================================

        sparse = self.sparse.retrieve(
            query
        )

        print(f"Sparse Retrieval: {len(sparse)} results")


        # ==========================================
        # RECIPROCAL RANK FUSION
        # ==========================================

        fused = self.fusion.fuse(
            [
                dense,
                sparse
            ]
        )

        print(f"RRF Fusion: {len(fused)} candidates")


        # ==========================================
        # CROSS ENCODER RERANKING
        # ==========================================

        print("CrossEncoder reranking...")

        reranked = self.reranker.rerank(
            query,
            fused,
            top_k=5
        )

        print(f"CrossEncoder: {len(reranked)} final documents")


        return reranked