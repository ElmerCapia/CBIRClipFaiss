from flask import Flask, jsonify, request, render_template_string, send_file
from flask_cors import CORS
import os

from services.search_service import search_similar_images

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def build_component_table(analysis):
    query = analysis["euclidean"]["a_sample"]
    result = analysis["euclidean"]["b_sample"]
    diff = analysis["euclidean"]["diff_sample"]
    squared = analysis["euclidean"]["squared_sample"]
    product = analysis["cosine"]["product_sample"]

    rows = ""

    for i in range(len(query)):
        rows += f"""
        <tr>
            <td>{i + 1}</td>
            <td>{query[i]:.6f}</td>
            <td>{result[i]:.6f}</td>
            <td>{diff[i]:.6f}</td>
            <td>{squared[i]:.8f}</td>
            <td>{product[i]:.8f}</td>
        </tr>
        """

    return rows


def interpret_similarity(cosine, angle):
    if cosine >= 0.85:
        level = "Muy alta"
        explanation = "Los vectores apuntan casi en la misma dirección. Las imágenes son muy parecidas."
    elif cosine >= 0.65:
        level = "Alta / moderada"
        explanation = "Los vectores tienen una dirección bastante cercana. Las imágenes comparten características visuales importantes."
    elif cosine >= 0.45:
        level = "Media"
        explanation = "Existe cierta relación visual, pero las imágenes no son tan cercanas."
    else:
        level = "Baja"
        explanation = "Los vectores están más separados. Las imágenes tienen poca similitud visual."

    return level, explanation


@app.route("/")
def home():
    return jsonify({
        "mensaje": "CBIR CLIP FAISS funcionando",
        "estado": "ok"
    })


@app.route("/image")
def image():
    image_path = request.args.get("path")

    if not image_path:
        return "No image path"

    return send_file(image_path)


@app.route("/lab")
def lab():
    return """
    <html>
    <head>
        <title>Laboratorio Vectorial CBIR</title>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: #0f172a;
                color: #e5e7eb;
            }

            .header {
                background: #020617;
                padding: 35px 50px;
                border-bottom: 1px solid #1e293b;
            }

            .title {
                font-size: 34px;
                font-weight: bold;
                color: #38bdf8;
            }

            .subtitle {
                margin-top: 10px;
                color: #94a3b8;
                font-size: 16px;
            }

            .container {
                padding: 35px 50px;
                display: grid;
                grid-template-columns: 1fr 380px;
                gap: 25px;
            }

            .card {
                background: #111827;
                border: 1px solid #1f2937;
                border-radius: 20px;
                padding: 28px;
            }

            .upload {
                border: 2px dashed #334155;
                border-radius: 18px;
                padding: 45px;
                text-align: center;
                background: #020617;
            }

            button {
                margin-top: 20px;
                padding: 13px 30px;
                border: none;
                border-radius: 999px;
                background: #2563eb;
                color: white;
                font-size: 15px;
                cursor: pointer;
            }

            button:hover {
                background: #1d4ed8;
            }

            .step {
                padding: 14px;
                border-radius: 12px;
                background: #020617;
                border: 1px solid #1e293b;
                margin-bottom: 12px;
            }

            .step b {
                color: #38bdf8;
            }
        </style>
    </head>

    <body>
        <div class="header">
            <div class="title">Laboratorio Vectorial CBIR</div>
            <div class="subtitle">
                Aprende cómo una imagen se convierte en vector y cómo se calcula su similitud con otras imágenes.
            </div>
        </div>

        <div class="container">
            <div class="card">
                <h2>Subir imagen</h2>

                <form action="/lab_result" method="post" enctype="multipart/form-data">
                    <div class="upload">
                        <h3>Selecciona una imagen</h3>
                        <p>El sistema mostrará todo el procedimiento matemático interno.</p>
                        <input type="file" name="image" required>
                        <br>
                        <button type="submit">Analizar similitud</button>
                    </div>
                </form>
            </div>

            <div class="card">
                <h2>Ruta del procedimiento</h2>
                <div class="step"><b>1.</b> Imagen digital como matriz RGB</div>
                <div class="step"><b>2.</b> Preprocesamiento y normalización</div>
                <div class="step"><b>3.</b> Extracción del descriptor con CLIP</div>
                <div class="step"><b>4.</b> Formación del vector de 768 dimensiones</div>
                <div class="step"><b>5.</b> Comparación con vectores del dataset</div>
                <div class="step"><b>6.</b> Distancia Euclidiana y Manhattan</div>
                <div class="step"><b>7.</b> Producto punto y similitud coseno</div>
                <div class="step"><b>8.</b> Ranking de imágenes similares</div>
            </div>
        </div>
    </body>
    </html>
    """


@app.route("/lab_result", methods=["POST"])
def lab_result():
    if "image" not in request.files:
        return "No se envió imagen"

    file = request.files["image"]
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    results = search_similar_images(file_path, top_k=10)

    best_match = results[0]
    analysis = best_match["analysis"]

    euclidean = analysis["euclidean"]
    manhattan = analysis["manhattan"]
    cosine = analysis["cosine"]

    component_rows = build_component_table(analysis)

    cosine_value = cosine["cosine_similarity"]
    angle_value = cosine["angle_degrees"]
    similarity_level, similarity_explanation = interpret_similarity(
        cosine_value,
        angle_value
    )

    ranking_cards = ""

    for result in results:
        ranking_cards += f"""
        <div class="result-card">
            <img src="/image?path={result['image']}">
            <div class="rank">#{result['rank']}</div>
            <div class="similarity">{result['similarity_percent']:.2f}%</div>
            <div class="path">{result['image']}</div>
        </div>
        """

    return render_template_string(f"""
    <html>
    <head>
        <title>Análisis Vectorial CBIR</title>

        <style>
            body {{
                margin: 0;
                font-family: Arial, sans-serif;
                background: #0f172a;
                color: #e5e7eb;
            }}

            .header {{
                background: #020617;
                padding: 32px 50px;
                border-bottom: 1px solid #1e293b;
            }}

            .title {{
                font-size: 34px;
                font-weight: bold;
                color: #38bdf8;
            }}

            .subtitle {{
                margin-top: 8px;
                color: #94a3b8;
            }}

            .container {{
                padding: 35px 50px;
            }}

            .section {{
                background: #111827;
                border: 1px solid #1f2937;
                border-radius: 20px;
                padding: 28px;
                margin-bottom: 28px;
            }}

            .two-columns {{
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 25px;
            }}

            .image-box {{
                background: #020617;
                border: 1px solid #1e293b;
                border-radius: 16px;
                padding: 18px;
                text-align: center;
            }}

            .image-box img {{
                max-width: 100%;
                height: 240px;
                object-fit: contain;
                border-radius: 12px;
            }}

            .label {{
                color: #38bdf8;
                font-weight: bold;
                margin-bottom: 10px;
            }}

            .explain {{
                background: #020617;
                border-left: 5px solid #38bdf8;
                padding: 18px;
                border-radius: 12px;
                color: #cbd5e1;
                line-height: 1.6;
            }}

            table {{
                width: 100%;
                border-collapse: collapse;
                margin-top: 18px;
                font-size: 14px;
            }}

            th, td {{
                border: 1px solid #334155;
                padding: 10px;
                text-align: center;
            }}

            th {{
                background: #020617;
                color: #38bdf8;
            }}

            td {{
                color: #e5e7eb;
            }}

            .formula {{
                background: #020617;
                border: 1px solid #1e293b;
                padding: 18px;
                border-radius: 14px;
                font-family: Consolas, monospace;
                color: #a7f3d0;
                line-height: 1.7;
                overflow-x: auto;
            }}

            .metric-grid {{
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 18px;
                margin-top: 20px;
            }}

            .metric {{
                background: #020617;
                border: 1px solid #1e293b;
                border-radius: 16px;
                padding: 20px;
            }}

            .metric-title {{
                color: #94a3b8;
                font-size: 14px;
            }}

            .metric-value {{
                font-size: 28px;
                font-weight: bold;
                color: #22c55e;
                margin-top: 8px;
            }}

            .vector-flow {{
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-top: 20px;
                flex-wrap: wrap;
            }}

            .flow-item {{
                background: #020617;
                border: 1px solid #334155;
                border-radius: 14px;
                padding: 18px;
                min-width: 160px;
                text-align: center;
            }}

            .arrow {{
                color: #38bdf8;
                font-size: 28px;
                font-weight: bold;
            }}

            .grid {{
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
                gap: 22px;
            }}

            .result-card {{
                position: relative;
                background: #020617;
                border: 1px solid #1f2937;
                border-radius: 18px;
                padding: 14px;
            }}

            .result-card img {{
                width: 100%;
                height: 155px;
                object-fit: cover;
                border-radius: 12px;
            }}

            .rank {{
                position: absolute;
                top: 20px;
                left: 20px;
                background: #2563eb;
                padding: 5px 10px;
                border-radius: 999px;
                font-weight: bold;
            }}

            .similarity {{
                margin-top: 12px;
                color: #22c55e;
                font-size: 20px;
                font-weight: bold;
            }}

            .path {{
                margin-top: 6px;
                font-size: 12px;
                color: #94a3b8;
                word-break: break-all;
            }}

            .btn {{
                display: inline-block;
                margin-top: 18px;
                color: white;
                background: #2563eb;
                padding: 12px 24px;
                border-radius: 999px;
                text-decoration: none;
            }}
        </style>
    </head>

    <body>
        <div class="header">
            <div class="title">Análisis Vectorial de Similitud de Imágenes</div>
            <div class="subtitle">
                Procedimiento completo: imagen → matriz → vector → distancia → similitud → ranking
            </div>
        </div>

        <div class="container">

            <div class="section">
                <h2>1. De imagen digital a matriz numérica</h2>

                <div class="two-columns">
                    <div class="image-box">
                        <div class="label">Imagen consultada</div>
                        <img src="/image?path={file_path}">
                    </div>

                    <div class="image-box">
                        <div class="label">Imagen más similar encontrada</div>
                        <img src="/image?path={best_match['image']}">
                    </div>
                </div>

                <br>

                <div class="explain">
                    Una imagen digital no es entendida directamente como “bus”, “flor” o “montaña”.
                    Para la computadora, una imagen es una matriz de valores numéricos.
                    Cada píxel se representa mediante canales RGB: rojo, verde y azul.
                    Luego, estos valores se procesan y se transforman en un vector descriptor.
                </div>
            </div>

            <div class="section">
                <h2>2. Flujo del algoritmo CBIR</h2>

                <div class="vector-flow">
                    <div class="flow-item">Imagen RGB<br>matriz de píxeles</div>
                    <div class="arrow">→</div>
                    <div class="flow-item">Preprocesamiento<br>tensor normalizado</div>
                    <div class="arrow">→</div>
                    <div class="flow-item">CLIP<br>extrae características</div>
                    <div class="arrow">→</div>
                    <div class="flow-item">Embedding<br>768 dimensiones</div>
                    <div class="arrow">→</div>
                    <div class="flow-item">FAISS<br>búsqueda vectorial</div>
                </div>

                <br>

                <div class="explain">
                    El sistema no compara imágenes píxel por píxel. En lugar de eso,
                    convierte cada imagen en un vector de características. Dos imágenes
                    son consideradas similares cuando sus vectores están cerca o apuntan
                    en una dirección parecida dentro del espacio vectorial.
                </div>
            </div>

            <div class="section">
                <h2>3. Tabla de componentes vectoriales</h2>

                <div class="explain">
                    Para explicar el cálculo, se muestran las primeras 10 componentes del vector de la imagen consultada
                    y del vector de la imagen recuperada. Cada componente representa una característica aprendida por CLIP.
                </div>

                <table>
                    <tr>
                        <th>i</th>
                        <th>Aᵢ Consulta</th>
                        <th>Bᵢ Resultado</th>
                        <th>Aᵢ - Bᵢ</th>
                        <th>(Aᵢ - Bᵢ)²</th>
                        <th>Aᵢ × Bᵢ</th>
                    </tr>
                    {component_rows}
                </table>
            </div>

            <div class="section">
                <h2>4. Distancia Euclidiana</h2>

                <div class="formula">
                    d(A,B) = √Σ(Aᵢ - Bᵢ)²<br><br>
                    Suma total de cuadrados = {euclidean['sum_squared']:.6f}<br>
                    Distancia euclidiana = √{euclidean['sum_squared']:.6f}<br>
                    Distancia euclidiana = {euclidean['distance']:.6f}
                </div>

                <br>

                <div class="explain">
                    La distancia euclidiana mide la separación geométrica entre dos vectores.
                    Mientras menor sea esta distancia, más cerca están las imágenes en el espacio vectorial.
                </div>
            </div>

            <div class="section">
                <h2>5. Distancia Manhattan</h2>

                <div class="formula">
                    d(A,B) = Σ|Aᵢ - Bᵢ|<br><br>
                    Distancia Manhattan = {manhattan['distance']:.6f}
                </div>

                <br>

                <div class="explain">
                    La distancia Manhattan suma las diferencias absolutas componente por componente.
                    Es como medir distancia moviéndose por cuadras, no en línea recta.
                </div>
            </div>

            <div class="section">
                <h2>6. Similitud Coseno</h2>

                <div class="formula">
                    cos(θ) = (A · B) / (||A|| ||B||)<br><br>
                    Producto punto A · B = {cosine['dot_product']:.6f}<br>
                    Norma ||A|| = {cosine['norm_a']:.6f}<br>
                    Norma ||B|| = {cosine['norm_b']:.6f}<br><br>
                    cos(θ) = {cosine['dot_product']:.6f} / ({cosine['norm_a']:.6f} × {cosine['norm_b']:.6f})<br>
                    Similitud coseno = {cosine['cosine_similarity']:.6f}<br>
                    Ángulo θ = {cosine['angle_degrees']:.2f}°
                </div>

                <br>

                <div class="explain">
                    La similitud coseno no mide principalmente la distancia, sino la dirección de los vectores.
                    Si dos vectores apuntan en direcciones parecidas, las imágenes tienen contenido visual similar.
                </div>
            </div>

            <div class="section">
                <h2>7. Interpretación del resultado</h2>

                <div class="metric-grid">
                    <div class="metric">
                        <div class="metric-title">Similitud coseno</div>
                        <div class="metric-value">{cosine_value:.4f}</div>
                    </div>

                    <div class="metric">
                        <div class="metric-title">Ángulo entre vectores</div>
                        <div class="metric-value">{angle_value:.2f}°</div>
                    </div>

                    <div class="metric">
                        <div class="metric-title">Nivel de similitud</div>
                        <div class="metric-value">{similarity_level}</div>
                    </div>
                </div>

                <br>

                <div class="explain">
                    {similarity_explanation}
                    En este caso, la imagen consultada se relaciona con la imagen recuperada porque sus embeddings
                    presentan una cercanía vectorial significativa.
                </div>
            </div>

            <div class="section">
                <h2>8. Ranking de imágenes similares</h2>

                <div class="grid">
                    {ranking_cards}
                </div>
            </div>

            <a class="btn" href="/lab">Nueva búsqueda</a>

        </div>
    </body>
    </html>
    """)


@app.route("/api/analyze", methods=["POST"])
def api_analyze():
    if "image" not in request.files:
        return jsonify({"error": "No se envió imagen"}), 400

    file = request.files["image"]
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    results = search_similar_images(file_path, top_k=10)

    return jsonify({
        "query_image": file_path,
        "total_results": len(results),
        "best_match": results[0],
        "ranking": results
    })


@app.route("/search", methods=["POST"])
def search():
    if "image" not in request.files:
        return jsonify({"error": "No se envió imagen"}), 400

    file = request.files["image"]
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    results = search_similar_images(file_path, top_k=10)
    return jsonify(results)


if __name__ == "__main__":
    app.run(debug=True)