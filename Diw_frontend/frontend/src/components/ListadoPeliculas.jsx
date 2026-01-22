// src/components/ListadoPeliculas.jsx
import { useState, useEffect, useRef } from "react";
import { Stack, Card, CardContent, Typography, Button } from "@mui/material";
import { getPeliculas, borrarPelicula } from "../../services/peliculasService";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { PDFDownloadLink, Document, Page, Text } from "@react-pdf/renderer";

/**
 * Componente que muestra un listado de películas y permite:
 * - Modificar o eliminar películas
 * - Imprimir listado desde el navegador
 * - Exportar listado a PDF usando jsPDF + html2canvas
 * - Exportar listado a PDF usando react-pdf
 *
 * @component
 * @returns {JSX.Element} Listado completo de películas con funcionalidades de exportación
 */
export default function ListadoPeliculas() {
  /** Estado con la lista de películas */
  const [peliculas, setPeliculas] = useState([]);

  /** Hook de navegación de react-router */
  const navigate = useNavigate();

  /** Ref para capturar el listado con html2canvas */
  const listadoRef = useRef(null);

  /**
   * Carga las películas al montar el componente
   */
  useEffect(() => {
    const cargarPeliculas = async () => {
      const res = await getPeliculas();
      if (res.ok) setPeliculas(res.datos);
    };
    cargarPeliculas();
  }, []);

  /**
   * Función para eliminar una película
   * @param {number} id - ID de la película a eliminar
   */
  const handleEliminar = async (id) => {
    if (confirm("¿Seguro que quieres eliminar esta película?")) {
      await borrarPelicula(id);
      setPeliculas(peliculas.filter(p => p.id !== id));
    }
  };

  /** 1️⃣ Impresión del listado desde el navegador */
  const handlePrint = () => {
    window.print();
  };

  /** 2️⃣ Exportar listado a PDF desde imagen usando jsPDF + html2canvas */
  const exportPDF = () => {
    const input = listadoRef.current;
    html2canvas(input).then(canvas => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("listado-peliculas.pdf");
    });
  };

  /** 3️⃣ Documento para react-pdf */
  const MyDoc = ({ peliculas }) => (
    <Document>
      <Page size="A4" style={{ padding: 20 }}>
        <Text style={{ fontSize: 20, marginBottom: 10 }}>Listado de Películas</Text>
        {peliculas.map(p => (
          <Text key={p.id}>
            {p.titulo} - Duración: {p.duracion} min - Estreno: {new Date(p.fecha_estreno).toLocaleDateString()}
          </Text>
        ))}
      </Page>
    </Document>
  );

  return (
    <Stack spacing={2} sx={{ maxWidth: 800, margin: "auto", mt: 4 }}>
      {/* Título del listado */}
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Listado de Películas</h2>

      {/* Botones de impresión/exportación */}
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <Button variant="outlined" onClick={handlePrint} sx={{ mr: 1 }}>
          Imprimir listado (navegador)
        </Button>

        <Button variant="outlined" onClick={exportPDF} sx={{ mr: 1 }}>
          Exportar listado a PDF (imagen)
        </Button>

        <PDFDownloadLink
          document={<MyDoc peliculas={peliculas} />}
          fileName="listado-peliculas.pdf"
          style={{ textDecoration: "none" }}
        >
          {({ loading }) => (
            <Button variant="outlined">
              {loading ? "Generando PDF..." : "Exportar listado a PDF (react-pdf)"}
            </Button>
          )}
        </PDFDownloadLink>
      </div>

      {/* Listado de películas */}
      <div ref={listadoRef}>
        {peliculas.length === 0 ? (
          <Typography align="center">No hay películas registradas.</Typography>
        ) : (
          peliculas.map((p) => (
            <Card key={p.id} variant="outlined">
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                {/* Datos de la película */}
                <div>
                  <Typography variant="h6">{p.titulo}</Typography>
                  <Typography variant="body2">
                    Duración: {p.duracion} min | Estreno: {new Date(p.fecha_estreno).toLocaleDateString()}
                  </Typography>
                </div>

                {/* Botones de acción */}
                <div>
                  <Button
                    variant="outlined"
                    onClick={() => navigate("/peliculas/modificar", { state: { pelicula: p } })}
                  >
                    Modificar
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleEliminar(p.id)}
                    sx={{ ml: 1 }}
                  >
                    Eliminar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </Stack>
  );
}
