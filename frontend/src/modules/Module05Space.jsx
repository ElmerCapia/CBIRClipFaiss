import { getImageUrl } from "../services/api";

function Module05Space({ analysisData }) {
  const ranking = analysisData?.ranking || [];

  if (!analysisData) {
    return (
      <section className="module05-page">
        <section className="module05-hero panel">
          <div>
            <span className="module05-badge">Módulo 05</span>
            <h2>Espacio vectorial</h2>
            <p>
              Primero genera el análisis en el Módulo 02 o 03 para visualizar cómo
              se ubican las imágenes similares en un espacio de características.
            </p>
          </div>
        </section>
      </section>
    );
  }

  const points = ranking.map((item, index) => {
    const angle = (index / ranking.length) * Math.PI * 2;
    const similarity = item.similarity_percent / 100;
    const radius = 210 - similarity * 150;

    return {
      ...item,
      x: 300 + Math.cos(angle) * radius,
      y: 220 + Math.sin(angle) * radius,
    };
  });

  return (
    <section className="module05-page">
      <section className="module05-hero panel">
        <div>
          <span className="module05-badge">Módulo 05</span>
          <h2>Espacio vectorial de imágenes</h2>
          <p>
            En este módulo veremos la idea central: cada imagen puede entenderse
            como un punto dentro de un espacio vectorial. Las imágenes más parecidas
            quedan más cerca del vector de consulta.
          </p>
        </div>
      </section>

      <section className="module05-story panel">
        <h2>1. Continuación del proceso</h2>

        <div className="module05-flow">
          <div>
            <strong>Módulo 03</strong>
            <span>Embedding de la imagen</span>
          </div>

          <b>→</b>

          <div>
            <strong>Módulo 04</strong>
            <span>Distancias vectoriales</span>
          </div>

          <b>→</b>

          <div className="active">
            <strong>Módulo 05</strong>
            <span>Ubicación en el espacio vectorial</span>
          </div>
        </div>
      </section>

      <section className="module05-grid">
        <div className="panel">
          <h2>2. ¿Qué significa espacio vectorial?</h2>

          <p>
            CLIP convierte cada imagen en un vector de muchas dimensiones.
            Aunque no podemos dibujar 768 dimensiones directamente, podemos
            representarlas de forma educativa en un plano 2D.
          </p>

          <div className="module05-equation">
            Imagen → Embedding → Punto en el espacio vectorial
          </div>

          <p className="module05-note">
            Esta visualización es una representación didáctica para entender la cercanía
            entre vectores. Más adelante se puede reemplazar por PCA real desde el backend.
          </p>
        </div>

        <div className="panel">
          <h2>3. Imagen consultada</h2>

          <div className="module05-query-card">
            <div className="module05-query-symbol">★</div>
            <p>
              La estrella representa el vector de la imagen que subiste.
              Las imágenes recuperadas se ubican alrededor según su similitud.
            </p>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>4. Proyección didáctica 2D</h2>

        <p>
          Mientras más cerca esté un punto de la estrella, más similar es la imagen
          respecto a la consulta.
        </p>

        <div className="module05-map">
          <svg viewBox="0 0 600 440" className="module05-svg">
            <line x1="40" y1="220" x2="560" y2="220" className="module05-axis" />
            <line x1="300" y1="40" x2="300" y2="400" className="module05-axis" />

            <circle cx="300" cy="220" r="50" className="module05-ring ring1" />
            <circle cx="300" cy="220" r="100" className="module05-ring ring2" />
            <circle cx="300" cy="220" r="160" className="module05-ring ring3" />

            <text x="310" y="210" className="module05-query-label">
              Consulta
            </text>

            <text x="300" y="226" textAnchor="middle" className="module05-star">
              ★
            </text>

            {points.map((point) => (
              <g key={point.rank}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="11"
                  className="module05-point"
                />
                <text
                  x={point.x}
                  y={point.y - 17}
                  textAnchor="middle"
                  className="module05-point-label"
                >
                  #{point.rank}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      <section className="panel">
        <h2>5. Vecinos más cercanos</h2>

        <div className="module05-neighbors">
          {ranking.map((item) => (
            <div className="module05-neighbor-card" key={item.rank}>
              <img src={getImageUrl(item.image)} alt="vecino" />

              <div>
                <strong>#{item.rank}</strong>
                <span>{item.similarity_percent.toFixed(2)}%</span>
              </div>

              <p>{item.image}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="module05-education panel">
        <h2>6. Interpretación educativa</h2>

        <p>
          En un sistema CBIR, buscar imágenes similares equivale a buscar vecinos
          cercanos dentro de un espacio vectorial. La imagen consultada es un punto,
          y cada imagen del dataset también es otro punto.
        </p>

        <div className="module05-summary">
          <div>
            <strong>Más cerca</strong>
            <span>Mayor similitud visual</span>
          </div>

          <div>
            <strong>Más lejos</strong>
            <span>Menor relación visual</span>
          </div>

          <div>
            <strong>FAISS</strong>
            <span>Encuentra los vecinos más cercanos rápidamente</span>
          </div>
        </div>

        <p>
          Por eso el ranking final no aparece al azar: se obtiene comparando la
          posición vectorial de la imagen consultada con las posiciones de las demás imágenes.
        </p>
      </section>
    </section>
  );
}

export default Module05Space;