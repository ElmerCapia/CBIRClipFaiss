import faiss
import numpy as np

from services.clip_service import get_embedding
from services.analysis_service import full_vector_analysis

index = faiss.read_index("embeddings/faiss.index")

image_paths = np.load(
    "embeddings/image_paths.npy",
    allow_pickle=True
)

dataset_embeddings = np.load(
    "embeddings/embeddings.npy"
).astype("float32")


def search_similar_images(image_path, top_k=10):
    query_embedding = get_embedding(image_path)

    query_for_faiss = np.array(
        [query_embedding]
    ).astype("float32")

    distances, indices = index.search(
        query_for_faiss,
        top_k
    )

    results = []

    for rank, (similarity, idx) in enumerate(
        zip(distances[0], indices[0]),
        start=1
    ):
        result_embedding = dataset_embeddings[idx]

        analysis = full_vector_analysis(
            query_embedding,
            result_embedding
        )

        results.append({
            "rank": rank,
            "image": str(image_paths[idx]),
            "similarity": float(similarity),
            "similarity_percent": float(similarity * 100),
            "analysis": analysis
        })

    return results