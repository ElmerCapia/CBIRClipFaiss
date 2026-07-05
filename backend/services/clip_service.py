from transformers import CLIPProcessor, CLIPModel
from PIL import Image
import torch
import numpy as np

print("Cargando CLIP...")

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")

print("CLIP cargado correctamente")


def get_embedding(image_path):

    image = Image.open(image_path).convert("RGB")

    inputs = processor(
        images=image,
        return_tensors="pt"
    )

    with torch.no_grad():
        outputs = model.vision_model(
            pixel_values=inputs["pixel_values"]
        )

    embedding = outputs.pooler_output.squeeze().cpu().numpy()

    embedding = embedding / np.linalg.norm(embedding)

    return embedding