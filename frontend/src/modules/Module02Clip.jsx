import { analyzeImage, getImageUrl } from "../services/api";

function Module02Clip({
  selectedFile,
  previewUrl,
  analysisData,
  setAnalysisData,
  loadingAnalysis,
  setLoadingAnalysis,
}) {
  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Primero sube una imagen en el Módulo 01.");
      return;
    }

    setLoadingAnalysis(true);

    try {
      const data = await analyzeImage(selectedFile);
      setAnalysisData(data);
    } catch (error) {
      console.error(error);
      alert("Error al conectar con Flask. Verifica que el backend esté ejecutándose.");
    }

    setLoadingAnalysis(false);
  };

  const best = analysisData?.best_match;
  const analysis = best?.analysis;
  const vectorSample = analysis?.query_vector_sample || [];

  return (
    <section className="module02-page">

      <section className="module02-hero panel">
        <div>
          <span className="module02-badge">Módulo 02</span>

          <h2>CLIP: extracción de características visuales</h2>

          <p>
            CLIP transforma una imagen en un vector numérico llamado
            <b> embedding</b>. Ese vector resume características visuales
            como formas, colores, texturas, patrones y contenido semántico.
          </p>
        </div>

        <button
          className="module02-main-button"
          onClick={handleAnalyze}
          disabled={!selectedFile || loadingAnalysis}
        >
          {loadingAnalysis ? "Procesando con CLIP..." : "Ejecutar análisis CLIP"}
        </button>
      </section>

      <section className="module02-process panel">
        <h2>1. ¿Qué ocurre internamente?</h2>

        <div className="module02-pipeline">

          <div className="module02-step">
            <span>01</span>
            <h3>Imagen RGB</h3>
            <p>La imagen entra como una matriz de píxeles.</p>
          </div>

          <b>→</b>

          <div className="module02-step">
            <span>02</span>
            <h3>Preprocesamiento</h3>
            <p>Se redimensiona y normaliza para el modelo.</p>
          </div>

          <b>→</b>

          <div className="module02-step">
            <span>03</span>
            <h3>Patches</h3>
            <p>La imagen se divide en pequeñas regiones visuales.</p>
          </div>

          <b>→</b>

          <div className="module02-step">
            <span>04</span>
            <h3>Encoder visual</h3>
            <p>CLIP aprende patrones y características profundas.</p>
          </div>

          <b>→</b>

          <div className="module02-step">
            <span>05</span>
            <h3>Embedding</h3>
            <p>La salida es un vector de 768 dimensiones.</p>
          </div>

        </div>
      </section>

      <section className="module02-workspace">
        <div className="panel">
          <h2>2. Imagen enviada a CLIP</h2>

          {previewUrl ? (
            <img
              className="module02-image"
              src={previewUrl}
              alt="Imagen enviada a CLIP"
            />
          ) : (
            <div className="module02-empty">
              Primero sube una imagen en el Módulo 01.
            </div>
          )}

          <p className="module02-note">
            Esta imagen será transformada en un descriptor matemático.
          </p>
        </div>

        <div className="panel">
          <h2>3. ¿Qué tipo de información extrae?</h2>

          <div className="module02-concept-grid">
            <div>
              <h3>🔷 Formas</h3>
              <p>Contornos, bordes y estructuras visibles.</p>
            </div>

            <div>
              <h3>🎨 Colores</h3>
              <p>Distribución cromática y contraste.</p>
            </div>

            <div>
              <h3>🧩 Texturas</h3>
              <p>Patrones repetidos o regiones visuales.</p>
            </div>

            <div>
              <h3>🧠 Semántica</h3>
              <p>Relación con conceptos visuales aprendidos.</p>
            </div>
          </div>
        </div>
      </section>

      {analysisData && (
        <>
          <section className="module02-result panel">
            <h2>4. Resultado del procesamiento con CLIP</h2>

            <div className="module02-metrics">
              <div>
                <span>Dimensión del embedding</span>
                <strong>{analysis.dimension}</strong>
              </div>

              <div>
                <span>Imágenes comparadas</span>
                <strong>900</strong>
              </div>

              <div>
                <span>Resultados recuperados</span>
                <strong>{analysisData.total_results}</strong>
              </div>

              <div>
                <span>Mejor similitud</span>
                <strong>{best.similarity_percent.toFixed(2)}%</strong>
              </div>
            </div>
          </section>

          <section className="module02-vector panel">
            <h2>5. Fragmento del embedding generado</h2>

            <p>
              El vector completo tiene <b>{analysis.dimension}</b> componentes.
              Aquí se muestran las primeras componentes para visualizar cómo la
              imagen queda representada matemáticamente.
            </p>

            <div className="module02-bars">
              {vectorSample.map((value, index) => (
                <div className="module02-bar-row" key={index}>
                  <span>v{index + 1}</span>

                  <div className="module02-bar-bg">
                    <div
                      className={
                        value >= 0
                          ? "module02-bar module02-positive"
                          : "module02-bar module02-negative"
                      }
                      style={{
                        width: `${Math.min(Math.abs(value) * 700, 100)}%`,
                      }}
                    ></div>
                  </div>

                  <strong>{value.toFixed(5)}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="module02-match">
            <div className="panel">
              <h2>6. Imagen más cercana encontrada</h2>

              <img
                className="module02-image"
                src={getImageUrl(best.image)}
                alt="Imagen similar"
              />

              <p className="module02-note">{best.image}</p>
            </div>

            <div className="panel">
              <h2>7. ¿Por qué fue recuperada?</h2>

              <div className="module02-explanation-box">
                <p>
                  La imagen consultada se convierte en un vector <b>A</b>.
                </p>

                <p>
                  Cada imagen del dataset también tiene un vector <b>B</b>.
                </p>

                <p>
                  FAISS busca los vectores más cercanos a <b>A</b>.
                </p>

                <p>
                  Si los vectores están cerca o apuntan en una dirección parecida,
                  las imágenes se consideran similares.
                </p>
              </div>

              <div className="module02-mini-formula">
                Imagen → CLIP → Vector → FAISS → Imagen similar
              </div>
            </div>
          </section>

          <section className="module02-education panel">
            <h2>8. Interpretación educativa</h2>

            <div className="module02-education-grid">
              <div>
                <h3>CLIP no compara píxeles</h3>
                <p>
                  No busca coincidencias exactas de color. Extrae características
                  visuales profundas.
                </p>
              </div>

              <div>
                <h3>El embedding es el puente</h3>
                <p>
                  Convierte la imagen visual en un objeto matemático que puede
                  compararse con otros vectores.
                </p>
              </div>

              <div>
                <h3>FAISS acelera la búsqueda</h3>
                <p>
                  Permite encontrar rápidamente los vectores más cercanos dentro
                  del dataset.
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {!analysisData && (
        <section className="module02-hint panel">
          <h2>Antes de continuar</h2>
          <p>
            Presiona <b>Ejecutar análisis CLIP</b> para que el sistema genere
            el embedding de la imagen y encuentre las primeras imágenes similares.
          </p>
        </section>
      )}

    </section>
  );
}

export default Module02Clip;