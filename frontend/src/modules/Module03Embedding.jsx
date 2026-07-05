import { analyzeImage } from "../services/api";

function Module03Embedding({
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
  const vector = analysis?.query_vector_sample || [];

  return (
    <section className="module03-page">
      <section className="module03-hero panel">
        <div>
          <span className="module03-badge">Módulo 03</span>

          <h2>Embedding: la imagen convertida en vector</h2>

          <p>
            En el módulo anterior, CLIP procesó la imagen. Ahora veremos qué produce:
            un <b>embedding</b>, es decir, un vector numérico que representa la imagen
            dentro de un espacio vectorial.
          </p>
        </div>

        <button
          className="module03-main-button"
          onClick={handleAnalyze}
          disabled={!selectedFile || loadingAnalysis}
        >
          {loadingAnalysis ? "Generando vector..." : "Generar embedding"}
        </button>
      </section>

      <section className="module03-story panel">
        <h2>1. Continuación del proceso</h2>

        <div className="module03-story-flow">
          <div>
            <strong>Módulo 01</strong>
            <span>Imagen como matriz RGB</span>
          </div>

          <b>→</b>

          <div>
            <strong>Módulo 02</strong>
            <span>CLIP extrae características</span>
          </div>

          <b>→</b>

          <div className="active">
            <strong>Módulo 03</strong>
            <span>Características convertidas en vector</span>
          </div>
        </div>

        <p className="module03-note">
          Este módulo explica cómo la imagen deja de ser solo una matriz de píxeles
          y pasa a ser un objeto matemático comparable con otros objetos.
        </p>
      </section>

      {!analysisData && (
        <section className="module03-empty panel">
          <h2>Primero genera el embedding</h2>

          <p>
            Sube una imagen en el Módulo 01 y luego presiona
            <b> Generar embedding</b>. El sistema usará CLIP para convertir la imagen
            en un vector de características.
          </p>

          {previewUrl && (
            <img
              className="module03-preview"
              src={previewUrl}
              alt="Imagen seleccionada"
            />
          )}
        </section>
      )}

      {analysisData && (
        <>
          <section className="module03-main-grid">
            <div className="panel">
              <h2>2. Imagen consultada</h2>

              <img
                className="module03-preview"
                src={previewUrl}
                alt="Imagen consultada"
              />

              <p className="module03-note">
                Esta imagen fue enviada a CLIP y ahora tiene una representación vectorial.
              </p>
            </div>

            <div className="panel">
              <h2>3. ¿Qué es el vector generado?</h2>

              <p>
                CLIP genera un vector con <b>{analysis.dimension} dimensiones</b>.
                Cada dimensión almacena una característica visual aprendida.
              </p>

              <div className="module03-vector-box">
                Imagen → CLIP → A = [v₁, v₂, v₃, ..., v₇₆₈]
              </div>

              <p className="module03-note">
                A este vector lo llamaremos <b>Vector A</b>, porque representa
                la imagen consultada.
              </p>
            </div>
          </section>

          <section className="panel">
            <h2>4. De imagen a vector: explicación visual</h2>

            <div className="module03-transform">
              <div>
                <span>📷</span>
                <strong>Imagen</strong>
                <p>Objeto visual</p>
              </div>

              <b>→</b>

              <div>
                <span>🤖</span>
                <strong>CLIP</strong>
                <p>Extrae características</p>
              </div>

              <b>→</b>

              <div>
                <span>📊</span>
                <strong>Embedding</strong>
                <p>Vector de {analysis.dimension} dimensiones</p>
              </div>

              <b>→</b>

              <div>
                <span>📐</span>
                <strong>Cálculo vectorial</strong>
                <p>Permite comparar imágenes</p>
              </div>
            </div>
          </section>

          <section className="panel">
            <h2>5. Primeras componentes del Vector A</h2>

            <p>
              El vector completo tiene {analysis.dimension} componentes. Para explicarlo
              de forma clara, mostramos las primeras 20. Cada valor corresponde a una
              característica extraída por CLIP.
            </p>

            <div className="module03-components">
              {vector.map((value, index) => (
                <div
                  className={
                    value >= 0
                      ? "module03-component positive"
                      : "module03-component negative"
                  }
                  key={`${index}-${value}`}
                >
                  <span>v{index + 1}</span>
                  <strong>{value.toFixed(5)}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2>6. Lectura del vector como gráfico</h2>

            <p>
              Las barras muestran la magnitud de cada componente. Una barra más larga
              indica que esa característica tiene mayor presencia en el vector.
            </p>

            <div className="module03-bars">
              {vector.map((value, index) => (
                <div className="module03-bar-row" key={`${index}-bar-${value}`}>
                  <span>v{index + 1}</span>

                  <div className="module03-bar-axis">
                    <div
                      className={
                        value >= 0
                          ? "module03-bar positive"
                          : "module03-bar negative"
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

          <section className="module03-meaning panel">
            <h2>7. ¿Por qué esto sirve para encontrar imágenes similares?</h2>

            <div className="module03-meaning-grid">
              <div>
                <h3>Imagen consultada</h3>
                <p>Se representa como un vector A.</p>
              </div>

              <div>
                <h3>Dataset</h3>
                <p>Cada imagen guardada también tiene su propio vector.</p>
              </div>

              <div>
                <h3>Comparación</h3>
                <p>El sistema mide qué vectores están más cerca de A.</p>
              </div>
            </div>

            <div className="module03-equation">
              Si A está cerca de B, entonces las imágenes son similares.
            </div>
          </section>

          <section className="module03-education panel">
            <h2>8. Conclusión educativa</h2>

            <p>
              El embedding es la pieza central del sistema. Gracias a él, una imagen
              puede tratarse como un vector matemático. Esto permite usar distancia
              euclidiana, distancia Manhattan, producto punto y similitud coseno para
              recuperar imágenes parecidas.
            </p>

            <p>
              En el siguiente módulo veremos exactamente cómo se comparan dos vectores
              componente por componente.
            </p>
          </section>
        </>
      )}
    </section>
  );
}

export default Module03Embedding;