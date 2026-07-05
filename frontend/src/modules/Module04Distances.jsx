function Module04Distances({ analysisData }) {
  const best = analysisData?.best_match;
  const analysis = best?.analysis;

  if (!analysisData || !analysis) {
    return (
      <section className="module04-page">
        <section className="module04-hero panel">
          <div>
            <span className="module04-badge">Módulo 04</span>
            <h2>Distancias vectoriales</h2>
            <p>
              Primero genera el embedding en el Módulo 02 o Módulo 03 para poder
              comparar vectores.
            </p>
          </div>
        </section>
      </section>
    );
  }

  const euclidean = analysis.euclidean;
  const manhattan = analysis.manhattan;
  const cosine = analysis.cosine;

  return (
    <section className="module04-page">
      <section className="module04-hero panel">
        <div>
          <span className="module04-badge">Módulo 04</span>

          <h2>Comparación vectorial y similitud</h2>

          <p>
            Ya tenemos el vector de la imagen consultada y el vector de la imagen
            más parecida. Ahora veremos cómo se comparan usando cálculo vectorial.
          </p>
        </div>
      </section>

      <section className="module04-story panel">
        <h2>1. Continuación del proceso</h2>

        <div className="module04-flow">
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

          <div>
            <strong>Módulo 03</strong>
            <span>Embedding vectorial</span>
          </div>

          <b>→</b>

          <div className="active">
            <strong>Módulo 04</strong>
            <span>Comparación de vectores</span>
          </div>
        </div>
      </section>

      <section className="module04-comparison panel">
        <h2>2. Dos imágenes, dos vectores</h2>

        <div className="module04-vector-pair">
          <div>
            <h3>Vector A</h3>
            <p>Imagen consultada</p>
            <code>A = [a₁, a₂, a₃, ..., a₇₆₈]</code>
          </div>

          <div>
            <h3>Vector B</h3>
            <p>Imagen recuperada</p>
            <code>B = [b₁, b₂, b₃, ..., b₇₆₈]</code>
          </div>
        </div>

        <p className="module04-note">
          La pregunta matemática es: ¿qué tan cerca está A de B?
        </p>
      </section>

      <section className="panel">
        <h2>3. Comparación componente por componente</h2>

        <p>
          Para explicar el cálculo se muestran las primeras 10 componentes.
          En realidad, el sistema realiza estas operaciones sobre las 768 dimensiones.
        </p>

        <div className="module04-table-wrapper">
          <table className="module04-table">
            <thead>
              <tr>
                <th>i</th>
                <th>Aᵢ</th>
                <th>Bᵢ</th>
                <th>Aᵢ - Bᵢ</th>
                <th>(Aᵢ - Bᵢ)²</th>
                <th>|Aᵢ - Bᵢ|</th>
                <th>Aᵢ × Bᵢ</th>
              </tr>
            </thead>

            <tbody>
              {euclidean.a_sample.map((_, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{euclidean.a_sample[index].toFixed(6)}</td>
                  <td>{euclidean.b_sample[index].toFixed(6)}</td>
                  <td>{euclidean.diff_sample[index].toFixed(6)}</td>
                  <td>{euclidean.squared_sample[index].toFixed(8)}</td>
                  <td>{manhattan.abs_diff_sample[index].toFixed(6)}</td>
                  <td>{cosine.product_sample[index].toFixed(8)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="module04-metrics">
        <div className="panel module04-metric-card">
          <h2>4. Distancia Euclidiana</h2>

          <div className="module04-formula">
            d(A,B) = √Σ(Aᵢ - Bᵢ)²
          </div>

          <p>
            Mide la distancia geométrica directa entre dos vectores. Mientras menor
            sea, más cerca están las imágenes.
          </p>

          <div className="module04-result">
            {euclidean.distance.toFixed(6)}
          </div>

          <small>
            Suma de cuadrados: {euclidean.sum_squared.toFixed(6)}
          </small>
        </div>

        <div className="panel module04-metric-card">
          <h2>5. Distancia Manhattan</h2>

          <div className="module04-formula">
            d(A,B) = Σ|Aᵢ - Bᵢ|
          </div>

          <p>
            Suma las diferencias absolutas componente por componente. Es útil para
            medir distancia acumulada.
          </p>

          <div className="module04-result">
            {manhattan.distance.toFixed(6)}
          </div>
        </div>

        <div className="panel module04-metric-card">
          <h2>6. Similitud Coseno</h2>

          <div className="module04-formula">
            cos(θ) = (A · B) / (||A|| ||B||)
          </div>

          <p>
            Mide la dirección de los vectores. Si apuntan en direcciones parecidas,
            las imágenes son similares.
          </p>

          <div className="module04-result">
            {cosine.cosine_similarity.toFixed(6)}
          </div>

          <small>
            Ángulo θ = {cosine.angle_degrees.toFixed(2)}°
          </small>
        </div>
      </section>

      <section className="panel">
        <h2>7. Producto punto y normas</h2>

        <div className="module04-dot-grid">
          <div>
            <span>Producto punto A · B</span>
            <strong>{cosine.dot_product.toFixed(6)}</strong>
          </div>

          <div>
            <span>Norma ||A||</span>
            <strong>{cosine.norm_a.toFixed(6)}</strong>
          </div>

          <div>
            <span>Norma ||B||</span>
            <strong>{cosine.norm_b.toFixed(6)}</strong>
          </div>

          <div>
            <span>Ángulo θ</span>
            <strong>{cosine.angle_degrees.toFixed(2)}°</strong>
          </div>
        </div>
      </section>

      <section className="module04-education panel">
        <h2>8. Interpretación educativa</h2>

        <p>
          La distancia euclidiana y Manhattan indican qué tan separados están los
          vectores. La similitud coseno indica si ambos vectores apuntan en una
          dirección parecida.
        </p>

        <div className="module04-summary">
          <div>
            <strong>Euclidiana</strong>
            <span>Menor distancia = más similitud</span>
          </div>

          <div>
            <strong>Manhattan</strong>
            <span>Menor suma de diferencias = más similitud</span>
          </div>

          <div>
            <strong>Coseno</strong>
            <span>Mayor valor = vectores más alineados</span>
          </div>
        </div>

        <p>
          En este sistema, la similitud coseno es especialmente importante porque
          compara la orientación de los embeddings generados por CLIP.
        </p>
      </section>
    </section>
  );
}

export default Module04Distances;