import { getImageUrl } from "../services/api";

function Module06Ranking({ analysisData }) {
  const ranking = analysisData?.ranking || [];
  const best = analysisData?.best_match;

  if (!analysisData || ranking.length === 0) {
    return (
      <section className="module06-page">
        <section className="module06-hero panel">
          <div>
            <span className="module06-badge">Módulo 06</span>
            <h2>Ranking de imágenes similares</h2>
            <p>
              Primero genera el análisis en el Módulo 02 o 03 para ver el ranking final.
            </p>
          </div>
        </section>
      </section>
    );
  }

  return (
    <section className="module06-page">
      <section className="module06-hero panel">
        <div>
          <span className="module06-badge">Módulo 06</span>

          <h2>Ranking final de imágenes similares</h2>

          <p>
            En este módulo se muestra el resultado final del sistema CBIR.
            Las imágenes aparecen ordenadas según su similitud vectorial con la imagen consultada.
          </p>
        </div>
      </section>

      <section className="module06-story panel">
        <h2>1. Cierre del proceso</h2>

        <div className="module06-flow">
          <div>
            <strong>Módulo 01</strong>
            <span>Imagen RGB</span>
          </div>

          <b>→</b>

          <div>
            <strong>Módulo 02</strong>
            <span>CLIP</span>
          </div>

          <b>→</b>

          <div>
            <strong>Módulo 03</strong>
            <span>Embedding</span>
          </div>

          <b>→</b>

          <div>
            <strong>Módulo 04</strong>
            <span>Distancias</span>
          </div>

          <b>→</b>

          <div>
            <strong>Módulo 05</strong>
            <span>Espacio vectorial</span>
          </div>

          <b>→</b>

          <div className="active">
            <strong>Módulo 06</strong>
            <span>Ranking final</span>
          </div>
        </div>
      </section>

      <section className="module06-highlight panel">
        <div>
          <h2>2. Mejor coincidencia encontrada</h2>

          <p>
            La imagen ubicada en el primer lugar es la más cercana al vector de consulta.
          </p>

          <div className="module06-best-score">
            {best.similarity_percent.toFixed(2)}%
          </div>

          <p className="module06-note">
            Similitud más alta dentro del conjunto recuperado.
          </p>
        </div>

        <div className="module06-best-image-card">
          <img src={getImageUrl(best.image)} alt="Mejor resultado" />

          <div>
            <strong>Resultado #{best.rank}</strong>
            <span>{best.image}</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>3. Ranking de resultados</h2>

        <p>
          Cada tarjeta representa una imagen recuperada. El porcentaje indica qué tan
          cercana es respecto al vector generado por CLIP.
        </p>

        <div className="module06-ranking-grid">
          {ranking.map((item) => (
            <div
              className={
                item.rank === 1
                  ? "module06-result-card best"
                  : "module06-result-card"
              }
              key={item.rank}
            >
              <div className="module06-image-wrapper">
                <img src={getImageUrl(item.image)} alt={`Resultado ${item.rank}`} />

                <div className="module06-rank-badge">
                  #{item.rank}
                </div>
              </div>

              <div className="module06-result-info">
                <strong>{item.similarity_percent.toFixed(2)}%</strong>

                <div className="module06-progress">
                  <div
                    style={{
                      width: `${item.similarity_percent}%`,
                    }}
                  ></div>
                </div>

                <p>{item.image}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="module06-explanation panel">
        <h2>4. ¿Cómo se ordena el ranking?</h2>

        <div className="module06-explain-grid">
          <div>
            <h3>1. Consulta</h3>
            <p>
              La imagen subida por el usuario se convierte en un vector A.
            </p>
          </div>

          <div>
            <h3>2. Comparación</h3>
            <p>
              A se compara con los vectores de las imágenes del dataset.
            </p>
          </div>

          <div>
            <h3>3. Similitud</h3>
            <p>
              Se calcula qué vectores están más cercanos o mejor alineados.
            </p>
          </div>

          <div>
            <h3>4. Ordenamiento</h3>
            <p>
              Los resultados se ordenan de mayor a menor similitud.
            </p>
          </div>
        </div>
      </section>

      <section className="module06-table-section panel">
        <h2>5. Tabla técnica del ranking</h2>

        <div className="module06-table-wrapper">
          <table className="module06-table">
            <thead>
              <tr>
                <th>Posición</th>
                <th>Imagen</th>
                <th>Similitud</th>
                <th>Interpretación</th>
              </tr>
            </thead>

            <tbody>
              {ranking.map((item) => (
                <tr key={item.rank}>
                  <td>#{item.rank}</td>
                  <td>{item.image}</td>
                  <td>{item.similarity_percent.toFixed(2)}%</td>
                  <td>
                    {item.rank === 1
                      ? "Vecino más cercano"
                      : "Vecino similar recuperado"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="module06-education panel">
        <h2>6. Interpretación educativa</h2>

        <p>
          El ranking no se genera por nombre, color exacto o coincidencia de píxeles.
          Se genera comparando vectores. Cada imagen del dataset tiene un embedding,
          y el sistema mide cuáles embeddings son más similares al embedding de consulta.
        </p>

        <div className="module06-summary">
          <div>
            <strong>Mayor similitud</strong>
            <span>Imagen más cercana al vector de consulta</span>
          </div>

          <div>
            <strong>Menor distancia</strong>
            <span>Mayor relación visual en el espacio vectorial</span>
          </div>

          <div>
            <strong>Ranking</strong>
            <span>Lista ordenada de vecinos más cercanos</span>
          </div>
        </div>

        <p>
          Por eso, este módulo representa la etapa final del sistema CBIR:
          convertir una consulta visual en un conjunto ordenado de imágenes similares.
        </p>
      </section>
    </section>
  );
}

export default Module06Ranking;