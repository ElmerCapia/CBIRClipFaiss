import { useState } from "react";
import "./index.css";

import Dashboard from "./modules/Dashboard";
import Module01Image from "./modules/Module01Image";
import Module02Clip from "./modules/Module02Clip";
import Module03Embedding from "./modules/Module03Embedding";
import Module04Distances from "./modules/Module04Distances";
import Module05Space from "./modules/Module05Space";
import Module06Ranking from "./modules/Module06Ranking";
import RequirementCard from "./components/RequirementCard";

const modules = [
  { id: "dashboard", number: "00", title: "Panel", subtitle: "Visión general" },
  { id: "image", number: "01", title: "Imagen digital", subtitle: "Píxeles y matriz RGB" },
  { id: "clip", number: "02", title: "CLIP", subtitle: "Extracción de características" },
  { id: "embedding", number: "03", title: "Embedding", subtitle: "Vector de 768 dimensiones" },
  { id: "distances", number: "04", title: "Distancias", subtitle: "Euclidiana, Manhattan y Coseno" },
  { id: "space", number: "05", title: "Espacio vectorial", subtitle: "PCA y vecinos" },
  { id: "ranking", number: "06", title: "Ranking", subtitle: "Top imágenes similares" },
];

function App() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const currentIndex = modules.findIndex((m) => m.id === activeModule);
  const current = modules[currentIndex];

  const sharedProps = {
    selectedFile,
    setSelectedFile,
    previewUrl,
    setPreviewUrl,
    analysisData,
    setAnalysisData,
    loadingAnalysis,
    setLoadingAnalysis,
  };

  const scrollTop = () => {
    document.querySelector(".main")?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToModule = (id) => {
    setActiveModule(id);
    setTimeout(scrollTop, 0);
  };

  const goPrevious = () => {
    if (currentIndex > 0) {
      goToModule(modules[currentIndex - 1].id);
    }
  };

  const goNext = () => {
    if (currentIndex < modules.length - 1) {
      goToModule(modules[currentIndex + 1].id);
    }
  };

  const progressPercent = (currentIndex / (modules.length - 1)) * 100;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <h1>Laboratorio VectorVision</h1>
          <p>Cálculo Vectorial aplicado a CBIR</p>
        </div>

        <nav className="menu">
          {modules.map((module) => (
            <button
              key={module.id}
              className={activeModule === module.id ? "menu-item active" : "menu-item"}
              onClick={() => goToModule(module.id)}
            >
              <span>{module.number}</span>
              <div>
                <strong>{module.title}</strong>
                <small>{module.subtitle}</small>
              </div>
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h2>Laboratorio Interactivo de Similitud de Imágenes</h2>
            <p>Imagen → Matriz RGB → CLIP → Embedding → Distancias → Ranking</p>
          </div>

          <div className="system-status">
            <span className="dot"></span>
            CLIP + FAISS activo
          </div>
        </header>

        <section className="progress-panel">
          <div className="progress-header">
            <strong>Progreso del laboratorio</strong>
            <span>{current.number} / 06</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <div className="progress-steps">
            {modules.map((module, index) => (
              <button
                key={module.id}
                className={
                  index === currentIndex
                    ? "progress-step active"
                    : index < currentIndex
                    ? "progress-step completed"
                    : "progress-step"
                }
                onClick={() => goToModule(module.id)}
              >
                {module.number}
              </button>
            ))}
          </div>
        </section>

        <section className="module-header">
          <div className="module-number">{current.number}</div>
          <div>
            <h1>{current.title}</h1>
            <p>{current.subtitle}</p>
          </div>
        </section>

        {activeModule === "dashboard" && <Dashboard />}
        {activeModule === "image" && <Module01Image {...sharedProps} />}
        {activeModule === "clip" && <Module02Clip {...sharedProps} />}
        {activeModule === "embedding" && <Module03Embedding {...sharedProps} />}

        {activeModule === "distances" &&
          (analysisData ? (
            <Module04Distances {...sharedProps} />
          ) : (
            <RequirementCard
              title="Primero necesitas generar el análisis"
              message="Para calcular distancias, primero debes subir una imagen y ejecutar CLIP. Así se obtiene el embedding que luego será comparado."
              buttonText="Ir al Módulo 02"
              onAction={() => goToModule("clip")}
            />
          ))}

        {activeModule === "space" &&
          (analysisData ? (
            <Module05Space {...sharedProps} />
          ) : (
            <RequirementCard
              title="Aún no hay vectores para visualizar"
              message="El espacio vectorial necesita embeddings generados por CLIP. Ejecuta primero el análisis para poder ubicar las imágenes como puntos."
              buttonText="Ir al Módulo 02"
              onAction={() => goToModule("clip")}
            />
          ))}

        {activeModule === "ranking" &&
          (analysisData ? (
            <Module06Ranking {...sharedProps} />
          ) : (
            <RequirementCard
              title="Todavía no existe ranking"
              message="El ranking se genera después de comparar el embedding de consulta con las imágenes del dataset."
              buttonText="Ir al Módulo 02"
              onAction={() => goToModule("clip")}
            />
          ))}

        <section className="navigation-panel">
          <button
            className="nav-button secondary"
            onClick={goPrevious}
            disabled={currentIndex === 0}
          >
            ← Anterior
          </button>

          <div className="navigation-info">
            <strong>{current.title}</strong>
            <span>{current.subtitle}</span>
          </div>

          <button
            className="nav-button primary"
            onClick={goNext}
            disabled={currentIndex === modules.length - 1}
          >
            Siguiente →
          </button>
        </section>
      </main>
    </div>
  );
}

export default App;