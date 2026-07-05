import { useEffect, useRef, useState } from "react";

function Module01Image({
  selectedFile,
  setSelectedFile,
  previewUrl,
  setPreviewUrl,
}) {
  const imageRef = useRef(null);
  const hiddenCanvasRef = useRef(null);
  const zoomCanvasRef = useRef(null);

  const [fileInfo, setFileInfo] = useState(null);
  const [selectedPixel, setSelectedPixel] = useState(null);
  const [rgbMatrix, setRgbMatrix] = useState([]);
  const [showGrid, setShowGrid] = useState(true);
  const [gridSize, setGridSize] = useState({ x: 1, y: 1 });

  useEffect(() => {
    if (!selectedFile || !previewUrl) return;

    const img = new Image();

    img.onload = () => {
      setFileInfo({
        name: selectedFile.name,
        type: selectedFile.type,
        size: `${(selectedFile.size / 1024).toFixed(2)} KB`,
        width: img.width,
        height: img.height,
        totalPixels: img.width * img.height,
        totalValues: img.width * img.height * 3,
      });
    };

    img.src = previewUrl;
  }, [selectedFile, previewUrl]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(url);
    setSelectedPixel(null);
    setRgbMatrix([]);
  };

  const prepareImageCanvas = () => {
    const image = imageRef.current;
    const canvas = hiddenCanvasRef.current;

    if (!image || !canvas) return;

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);

    const rect = image.getBoundingClientRect();

    setGridSize({
      x: rect.width / image.naturalWidth,
      y: rect.height / image.naturalHeight,
    });
  };

  const buildLocalMatrix = (x, y) => {
    const canvas = hiddenCanvasRef.current;
    if (!canvas) return [];

    const ctx = canvas.getContext("2d");
    const matrix = [];

    for (let row = y; row < Math.min(y + 4, canvas.height); row++) {
      const matrixRow = [];

      for (let col = x; col < Math.min(x + 4, canvas.width); col++) {
        const px = ctx.getImageData(col, row, 1, 1).data;
        matrixRow.push(`[${px[0]}, ${px[1]}, ${px[2]}]`);
      }

      matrix.push(matrixRow);
    }

    return matrix;
  };

  const drawPixelZoom = (x, y) => {
    const sourceCanvas = hiddenCanvasRef.current;
    const zoomCanvas = zoomCanvasRef.current;

    if (!sourceCanvas || !zoomCanvas) return;

    const sourceCtx = sourceCanvas.getContext("2d");
    const zoomCtx = zoomCanvas.getContext("2d");

    const regionSize = 20;
    const scale = 16;

    const startX = Math.max(0, x - Math.floor(regionSize / 2));
    const startY = Math.max(0, y - Math.floor(regionSize / 2));

    const width = Math.min(regionSize, sourceCanvas.width - startX);
    const height = Math.min(regionSize, sourceCanvas.height - startY);

    zoomCanvas.width = regionSize * scale;
    zoomCanvas.height = regionSize * scale;

    zoomCtx.clearRect(0, 0, zoomCanvas.width, zoomCanvas.height);
    zoomCtx.imageSmoothingEnabled = false;

    const imageData = sourceCtx.getImageData(startX, startY, width, height);

    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = width;
    tempCanvas.height = height;

    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.putImageData(imageData, 0, 0);

    zoomCtx.drawImage(tempCanvas, 0, 0, width * scale, height * scale);

    zoomCtx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    zoomCtx.lineWidth = 1;

    for (let i = 0; i <= regionSize; i++) {
      zoomCtx.beginPath();
      zoomCtx.moveTo(i * scale, 0);
      zoomCtx.lineTo(i * scale, zoomCanvas.height);
      zoomCtx.stroke();

      zoomCtx.beginPath();
      zoomCtx.moveTo(0, i * scale);
      zoomCtx.lineTo(zoomCanvas.width, i * scale);
      zoomCtx.stroke();
    }

    const selectedX = x - startX;
    const selectedY = y - startY;

    zoomCtx.strokeStyle = "#facc15";
    zoomCtx.lineWidth = 4;
    zoomCtx.strokeRect(selectedX * scale, selectedY * scale, scale, scale);
  };

  const handlePixelSelection = (event) => {
    const image = imageRef.current;
    const canvas = hiddenCanvasRef.current;

    if (!image || !canvas) return;

    const rect = image.getBoundingClientRect();

    const relativeX = event.clientX - rect.left;
    const relativeY = event.clientY - rect.top;

    if (
      relativeX < 0 ||
      relativeY < 0 ||
      relativeX > rect.width ||
      relativeY > rect.height
    ) {
      return;
    }

    const x = Math.floor((relativeX / rect.width) * image.naturalWidth);
    const y = Math.floor((relativeY / rect.height) * image.naturalHeight);

    const ctx = canvas.getContext("2d");
    const data = ctx.getImageData(x, y, 1, 1).data;

    const newPixel = {
      x,
      y,
      markerX: (x / image.naturalWidth) * 100,
      markerY: (y / image.naturalHeight) * 100,
      r: data[0],
      g: data[1],
      b: data[2],
      updatedAt: Date.now(),
    };

    setSelectedPixel(newPixel);
    setRgbMatrix(buildLocalMatrix(x, y));

    setTimeout(() => {
      drawPixelZoom(x, y);
    }, 0);
  };

  return (
    <section className="module01-page">
      <section className="module01-hero panel">
        <div>
          <span className="module01-badge">Módulo 01</span>

          <h2>La imagen digital como matriz numérica</h2>

          <p>
            Una imagen digital está formada por píxeles. Cada píxel puede
            representarse como un vector RGB con tres componentes: rojo, verde y azul.
          </p>
        </div>

        <div className="module01-rgb-card">
          <div className="module01-channel module01-red-channel">
            <span>🔴 R</span>
            <small>Canal rojo</small>
          </div>

          <div className="module01-channel module01-green-channel">
            <span>🟢 G</span>
            <small>Canal verde</small>
          </div>

          <div className="module01-channel module01-blue-channel">
            <span>🔵 B</span>
            <small>Canal azul</small>
          </div>
        </div>
      </section>

      <section className="module01-upload panel">
        <div>
          <h2>1. Seleccionar imagen</h2>
          <p>
            Sube una imagen para inspeccionar sus píxeles, coordenadas y valores RGB.
          </p>
        </div>

        <label className="module01-upload-button">
          Seleccionar imagen
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </label>
      </section>

      {previewUrl && (
        <section className="module01-workspace">
          <div className="panel">
            <div className="module01-title-row">
              <h2>2. Imagen visual</h2>

              <button
                type="button"
                className="module01-grid-button"
                onClick={() => setShowGrid(!showGrid)}
              >
                {showGrid ? "Ocultar cuadrícula" : "Mostrar cuadrícula"}
              </button>
            </div>

            <div className="module01-image-frame">
              <div
                className="module01-image-wrapper"
                onClick={handlePixelSelection}
              >
                <img
                  ref={imageRef}
                  src={previewUrl}
                  className="module01-interactive-image"
                  onLoad={prepareImageCanvas}
                  alt="Imagen cargada"
                />

                {showGrid && (
                  <div
                    className="module01-pixel-grid"
                    style={{
                      backgroundSize: `${gridSize.x}px ${gridSize.y}px`,
                    }}
                  />
                )}

                {selectedPixel && (
                  <div
                    className="module01-marker"
                    style={{
                      left: `${selectedPixel.markerX}%`,
                      top: `${selectedPixel.markerY}%`,
                    }}
                  />
                )}
              </div>
            </div>

            <canvas ref={hiddenCanvasRef} style={{ display: "none" }} />

            <p className="module01-note">
              Haz clic sobre la imagen. El marcador amarillo indica el píxel seleccionado.
            </p>
          </div>

          <div className="panel">
            <h2>3. Información matemática</h2>

            {fileInfo && (
              <div className="module01-info-grid">
                <InfoItem label="Nombre" value={fileInfo.name} />
                <InfoItem label="Tipo" value={fileInfo.type} />
                <InfoItem label="Tamaño" value={fileInfo.size} />
                <InfoItem label="Resolución" value={`${fileInfo.width} × ${fileInfo.height}`} />
                <InfoItem label="Píxeles" value={fileInfo.totalPixels} />
                <InfoItem label="Valores numéricos" value={fileInfo.totalValues} />
              </div>
            )}

            {selectedPixel ? (
              <PixelInspector
                key={selectedPixel.updatedAt}
                pixel={selectedPixel}
              />
            ) : (
              <div className="module01-empty-pixel">
                Selecciona un punto de la imagen para ver su coordenada y vector RGB.
              </div>
            )}
          </div>
        </section>
      )}

      {selectedPixel && (
        <section className="panel">
          <h2>4. Zoom real del píxel seleccionado</h2>

          <p>
            Esta vista muestra una región de 20×20 píxeles alrededor del punto
            seleccionado. Aquí cada cuadrito representa un píxel real.
          </p>

          <div className="module01-zoom-area">
            <canvas ref={zoomCanvasRef} className="module01-zoom-canvas" />
          </div>
        </section>
      )}

      {rgbMatrix.length > 0 && (
        <section className="panel">
          <h2>5. Matriz RGB local</h2>

          <p>
            Esta matriz muestra una pequeña región cercana al píxel seleccionado.
            Cada celda representa un píxel en formato <b>[R, G, B]</b>.
          </p>

          <div className="module01-matrix">
            {rgbMatrix.map((row, rowIndex) => (
              <div className="module01-matrix-row" key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <span key={`${rowIndex}-${colIndex}-${cell}`}>{cell}</span>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {selectedPixel && (
        <EducationalExplanation
          key={selectedPixel.updatedAt}
          pixel={selectedPixel}
        />
      )}
    </section>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="module01-info-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function PixelInspector({ pixel }) {
  return (
    <div className="module01-pixel-card">
      <h3>Píxel seleccionado</h3>

      <div className="module01-coordinate-box">
        Coordenada:
        <b> ({pixel.x}, {pixel.y})</b>
      </div>

      <div className="module01-rgb-values">
        <div>
          <span className="module01-red-text">🔴 Canal rojo</span>
          <strong>{pixel.r}</strong>
        </div>

        <div>
          <span className="module01-green-text">🟢 Canal verde</span>
          <strong>{pixel.g}</strong>
        </div>

        <div>
          <span className="module01-blue-text">🔵 Canal azul</span>
          <strong>{pixel.b}</strong>
        </div>
      </div>

      <div className="module01-vector-box">
        Vector RGB del píxel:
        <b> [{pixel.r}, {pixel.g}, {pixel.b}]</b>
      </div>
    </div>
  );
}

function EducationalExplanation({ pixel }) {
  return (
    <section className="module01-education panel">
      <h2>6. Interpretación educativa</h2>

      <p>
        Matemáticamente, una imagen puede verse como una matriz. Cada posición
        de esa matriz corresponde a un píxel. En este caso, el píxel ubicado en
        la coordenada <b>({pixel.x}, {pixel.y})</b> tiene el vector:
      </p>

      <div className="module01-vector-equation">
        P({pixel.x}, {pixel.y}) = [{pixel.r}, {pixel.g}, {pixel.b}]
      </div>

      <p>
        Esto significa que ese punto contiene intensidad de rojo
        <b> {pixel.r}</b>, intensidad de verde
        <b> {pixel.g}</b> e intensidad de azul
        <b> {pixel.b}</b>. En los siguientes módulos, esta información visual
        será transformada por CLIP en un embedding de 768 dimensiones.
      </p>
    </section>
  );
}

export default Module01Image;