// src/components/GraficaPeliculasPorSaga.jsx
import { useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/**
 * Componente que renderiza una gráfica de barras mostrando
 * el número de películas por saga. Permite exportar la gráfica a PDF.
 *
 * @component
 * @returns {JSX.Element} Gráfica de barras de películas por saga
 */
const GraficaPeliculasPorSaga = () => {
  /** Ref al div que contiene la gráfica para capturar con html2canvas */
  const chartRef = useRef(null);

  /**
   * Datos de ejemplo para la gráfica.
   * Cada objeto representa una saga con su número de películas.
   * @type {Array<{saga: string, peliculas: number}>}
   */
  const data = [
    { saga: "Star Wars", peliculas: 9 },
    { saga: "Harry Potter", peliculas: 8 },
    { saga: "El Señor de los Anillos", peliculas: 6 },
    { saga: "Marvel", peliculas: 32 }
  ];

  /**
   * Genera un PDF de la gráfica utilizando jsPDF y html2canvas.
   */
  const exportPDF = () => {
    const input = chartRef.current;
    html2canvas(input).then(canvas => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("grafica-sagas.pdf");
    });
  };

  return (
    <div>
      {/* Título de la gráfica */}
      <h2>Número de películas por saga</h2>

      {/* Contenedor de la gráfica, referenciado para exportación a PDF */}
      <div ref={chartRef}>
        <BarChart width={600} height={300} data={data}>
          {/* Grid de la gráfica */}
          <CartesianGrid strokeDasharray="3 3" />

          {/* Ejes X y Y */}
          <XAxis dataKey="saga" />
          <YAxis />

          {/* Información sobreimpresa (tooltip) */}
          <Tooltip />

          {/* Leyenda de la serie de datos */}
          <Legend />

          {/* Serie de datos */}
          <Bar dataKey="peliculas" />
        </BarChart>
      </div>

      {/* Botón para exportar la gráfica a PDF */}
      <button onClick={exportPDF} style={{ marginTop: "10px" }}>
        Exportar gráfica a PDF
      </button>
    </div>
  );
};

export default GraficaPeliculasPorSaga;
