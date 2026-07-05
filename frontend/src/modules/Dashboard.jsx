function Dashboard() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div className="dashboard-hero-content">
          <span className="dashboard-badge">
            Proyecto educativo de Cálculo Vectorial 
          </span>

          <h1>
            VectorVision Lab
          </h1>

          <h2>
            Laboratorio Interactivo de Similitud de Imágenes
          </h2>

          <p>
            Este sistema explica paso a paso cómo una imagen digital se convierte
            en datos, luego en un vector de características, y finalmente se compara
            con otras imágenes usando cálculo vectorial.
          </p>

          <div className="dashboard-hero-actions">
            <div>
              <strong>Objetivo principal</strong>
              <span>
                Comprender cómo las distancias vectoriales permiten recuperar imágenes similares.
              </span>
            </div>
          </div>
        </div>

        <div className="dashboard-status-card">
          <h3>Estado del laboratorio</h3>

          <div className="dashboard-status-item">
            <span className="status-dot"></span>
            Backend Flask activo
          </div>

          <div className="dashboard-status-item">
            <span className="status-dot"></span>
            CLIP disponible
          </div>

          <div className="dashboard-status-item">
            <span className="status-dot"></span>
            FAISS indexado
          </div>

          <div className="dashboard-status-item">
            <span className="status-dot"></span>
            Dataset cargado
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>¿Cómo funciona el laboratorio?</h2>

        <div className="dashboard-pipeline">
          <div className="dashboard-pipe-box">
            <span>01</span>
            <strong>Imagen</strong>
            <p>Matriz RGB</p>
          </div>

          <b>→</b>

          <div className="dashboard-pipe-box">
            <span>02</span>
            <strong>CLIP</strong>
            <p>Características visuales</p>
          </div>

          <b>→</b>

          <div className="dashboard-pipe-box">
            <span>03</span>
            <strong>Embedding</strong>
            <p>Vector 768D</p>
          </div>

          <b>→</b>

          <div className="dashboard-pipe-box">
            <span>04</span>
            <strong>Distancias</strong>
            <p>Cálculo vectorial</p>
          </div>

          <b>→</b>

          <div className="dashboard-pipe-box">
            <span>05</span>
            <strong>Espacio</strong>
            <p>Vecinos cercanos</p>
          </div>

          <b>→</b>

          <div className="dashboard-pipe-box">
            <span>06</span>
            <strong>Ranking</strong>
            <p>Resultados finales</p>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Ruta de aprendizaje</h2>

        <div className="dashboard-learning-grid">
          <div className="dashboard-card">
            <h3>1. Imagen como matriz</h3>
            <p>
              La imagen se interpreta como una matriz de píxeles. Cada píxel tiene
              valores rojo, verde y azul.
            </p>
          </div>

          <div className="dashboard-card">
            <h3>2. Extracción con CLIP</h3>
            <p>
              CLIP procesa la imagen y extrae características visuales profundas.
            </p>
          </div>

          <div className="dashboard-card">
            <h3>3. Vector de características</h3>
            <p>
              La imagen se convierte en un embedding, es decir, un vector de 768 dimensiones.
            </p>
          </div>

          <div className="dashboard-card">
            <h3>4. Comparación vectorial</h3>
            <p>
              Se aplican distancia euclidiana, Manhattan y similitud coseno para medir similitud.
            </p>
          </div>

          <div className="dashboard-card">
            <h3>5. Espacio vectorial</h3>
            <p>
              Las imágenes se representan como puntos. Las más cercanas son más similares.
            </p>
          </div>

          <div className="dashboard-card">
            <h3>6. Ranking final</h3>
            <p>
              El sistema ordena las imágenes recuperadas según su similitud con la consulta.
            </p>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Información técnica del proyecto</h2>

        <div className="dashboard-stats-grid">
          <div className="dashboard-stat">
            <h3>900</h3>
            <p>imágenes indexadas</p>
          </div>

          <div className="dashboard-stat">
            <h3>10</h3>
            <p>categorías</p>
          </div>

          <div className="dashboard-stat">
            <h3>768</h3>
            <p>dimensiones del embedding</p>
          </div>

          <div className="dashboard-stat">
            <h3>3</h3>
            <p>métricas vectoriales</p>
          </div>

          <div className="dashboard-stat">
            <h3>FAISS</h3>
            <p>motor de búsqueda</p>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Tecnologías utilizadas</h2>

        <div className="dashboard-tech-grid">
          <div>
            <strong>React + Vite</strong>
            <span>Interfaz interactiva del laboratorio</span>
          </div>

          <div>
            <strong>Flask</strong>
            <span>API backend para procesar imágenes</span>
          </div>

          <div>
            <strong>CLIP</strong>
            <span>Modelo de IA para generar embeddings visuales</span>
          </div>

          <div>
            <strong>FAISS</strong>
            <span>Búsqueda eficiente de vectores similares</span>
          </div>

          <div>
            <strong>Python</strong>
            <span>Procesamiento, embeddings y cálculo vectorial</span>
          </div>

          <div>
            <strong>Cálculo Vectorial</strong>
            <span>Distancias, normas, producto punto y ángulos</span>
          </div>
        </div>
      </section>

      <section className="dashboard-section dashboard-objective">
        <h2>Objetivo académico</h2>

        <p>
          El propósito de VectorVision Lab no es únicamente mostrar resultados de búsqueda,
          sino explicar de forma educativa cómo las imágenes pueden representarse como
          vectores y cómo el cálculo vectorial permite medir la similitud entre ellas.
        </p>

        <p>
          De esta manera, el proyecto conecta conceptos matemáticos como matriz, vector,
          norma, distancia, producto punto y ángulo con una aplicación real de inteligencia
          artificial y recuperación de imágenes por contenido.
        </p>
      </section>
    </div>
  );
}

export default Dashboard;