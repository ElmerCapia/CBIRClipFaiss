from services.clip_service import get_embedding

image_path = "dataset/training_set/bus/370.jpg"

embedding = get_embedding(image_path)

print("\nEMBEDDING GENERADO")
print("=" * 50)

print("Tipo:", type(embedding))
print("Shape:", embedding.shape)
print("Dimensiones:", len(embedding))

print("\nPrimeros 20 valores:")

for valor in embedding[:20]:
    print(round(float(valor), 6))