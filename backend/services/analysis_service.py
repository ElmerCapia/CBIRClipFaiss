import numpy as np


def euclidean_analysis(a, b, sample_size=10):
    diff = a - b
    squared = diff ** 2
    sum_squared = np.sum(squared)
    distance = np.sqrt(sum_squared)

    return {
        "formula": "d(A,B) = sqrt(sum((Ai - Bi)^2))",
        "a_sample": a[:sample_size].tolist(),
        "b_sample": b[:sample_size].tolist(),
        "diff_sample": diff[:sample_size].tolist(),
        "squared_sample": squared[:sample_size].tolist(),
        "sum_squared": float(sum_squared),
        "distance": float(distance)
    }


def manhattan_analysis(a, b, sample_size=10):
    diff_abs = np.abs(a - b)
    distance = np.sum(diff_abs)

    return {
        "formula": "d(A,B) = sum(|Ai - Bi|)",
        "abs_diff_sample": diff_abs[:sample_size].tolist(),
        "distance": float(distance)
    }


def cosine_analysis(a, b, sample_size=10):
    products = a * b
    dot_product = np.sum(products)

    norm_a_parts = a ** 2
    norm_b_parts = b ** 2

    norm_a = np.sqrt(np.sum(norm_a_parts))
    norm_b = np.sqrt(np.sum(norm_b_parts))

    cosine = dot_product / (norm_a * norm_b)
    cosine = np.clip(cosine, -1, 1)

    angle = np.degrees(np.arccos(cosine))

    return {
        "formula": "cos(theta) = (A dot B) / (||A|| ||B||)",
        "a_sample": a[:sample_size].tolist(),
        "b_sample": b[:sample_size].tolist(),
        "product_sample": products[:sample_size].tolist(),
        "dot_product": float(dot_product),
        "norm_a_sample": norm_a_parts[:sample_size].tolist(),
        "norm_b_sample": norm_b_parts[:sample_size].tolist(),
        "norm_a": float(norm_a),
        "norm_b": float(norm_b),
        "cosine_similarity": float(cosine),
        "angle_degrees": float(angle)
    }


def full_vector_analysis(query_embedding, result_embedding):
    return {
        "dimension": int(len(query_embedding)),
        "query_vector_sample": query_embedding[:20].tolist(),
        "result_vector_sample": result_embedding[:20].tolist(),
        "euclidean": euclidean_analysis(query_embedding, result_embedding),
        "manhattan": manhattan_analysis(query_embedding, result_embedding),
        "cosine": cosine_analysis(query_embedding, result_embedding)
    }