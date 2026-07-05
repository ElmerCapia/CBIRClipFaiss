from services.search_service import search_similar_images

query_image = "uploads/buzz.jpg"

results = search_similar_images(
    query_image,
    top_k=10
)

print("\nRESULTADOS")
print("=" * 50)

for i, result in enumerate(results):

    print(
        f"{i+1}. "
        f"{result['image']} "
        f" -> "
        f"{result['similarity']:.4f}"
    )