from services.clip_service import get_embedding
import os
import numpy as np

DATASET_PATH = "dataset/training_set"

embeddings = []
image_paths = []

for root, dirs, files in os.walk(DATASET_PATH):

    for file in files:

        if file.lower().endswith((".jpg", ".jpeg", ".png")):

            image_path = os.path.join(root, file)

            print("Procesando:", image_path)

            embedding = get_embedding(image_path)

            embeddings.append(embedding)
            image_paths.append(image_path)

embeddings = np.array(embeddings)

print("\nTotal imágenes:", len(image_paths))
print("Shape embeddings:", embeddings.shape)

np.save(
    "embeddings/embeddings.npy",
    embeddings
)

np.save(
    "embeddings/image_paths.npy",
    image_paths
)

print("\nEmbeddings guardados correctamente")