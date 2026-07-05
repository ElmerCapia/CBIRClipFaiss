import faiss
import numpy as np

print("Cargando embeddings...")

embeddings = np.load(
    "embeddings/embeddings.npy"
).astype("float32")

print("Shape:", embeddings.shape)

dimension = embeddings.shape[1]

print("Dimensión:", dimension)

index = faiss.IndexFlatIP(dimension)

index.add(embeddings)

print("Vectores indexados:", index.ntotal)

faiss.write_index(
    index,
    "embeddings/faiss.index"
)

print("Índice guardado correctamente")