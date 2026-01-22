// src/components/BuscarPelicula.jsx
import { useState, useEffect } from "react";
import { TextField, Button, Stack, Card, CardContent, MenuItem } from "@mui/material";
import DialogoResultado from "./DialogoResultado";
import { getPeliculas } from "../../services/peliculasService"; // función que devuelve todas las películas

/**
 * Componente para buscar y mostrar detalles de una película existente.
 *
 * @component
 * @returns {JSX.Element} Formulario de búsqueda de película y detalle
 */
export default function BuscarPelicula() {
  /** Estado con la lista de películas cargadas desde el backend */
  const [peliculas, setPeliculas] = useState([]);

  /** Estado con el ID de la película seleccionada */
  const [seleccionada, setSeleccionada] = useState("");

  /** Estado con los detalles de la película seleccionada */
  const [detalle, setDetalle] = useState(null);

  /**
   * Estado del diálogo de resultado
   * @type {Object}
   * @property {boolean} open - Si el diálogo está abierto
   * @property {string} titulo - Título del diálogo
   * @property {string} mensaje - Mensaje mostrado
   */
  const [dialog, setDialog] = useState({ open: false, titulo: "", mensaje: "" });

  /**
   * Carga las películas al montar el componente.
   * Si ocurre un error, muestra un diálogo de error.
   */
  useEffect(() => {
    const cargarPeliculas = async () => {
      try {
        const res = await getPeliculas();
        if (res.ok && res.datos) {
          setPeliculas(res.datos);
        } else {
          setDialog({ open: true, titulo: "Error", mensaje: "No se pudieron cargar las películas." });
        }
      } catch (err) {
        setDialog({ open: true, titulo: "Error", mensaje: "Error de conexión al backend." });
      }
    };
    cargarPeliculas();
  }, []);

  /**
   * Busca la película seleccionada por su ID y actualiza el estado detalle.
   * Muestra un diálogo si no se encuentra la película.
   */
  const handleBuscar = () => {
    const pelicula = peliculas.find(p => p.id === parseInt(seleccionada));
    if (!pelicula) {
      setDetalle(null);
      setDialog({ open: true, titulo: "No encontrada", mensaje: "Película no encontrada." });
    } else {
      setDetalle(pelicula);
    }
  };

  return (
    <Stack
      spacing={2}
      sx={{
        maxWidth: 400,
        margin: "auto",      // centra horizontalmente
        mt: 4,               // separación del navbar
        alignItems: "center" // centra los elementos dentro del stack
      }}
    >
      {/* Título del formulario */}
      <h2>Buscar Película</h2>

      {/* Selector de película */}
      <TextField
        select
        fullWidth
        label="Selecciona una película"
        value={seleccionada}
        onChange={(e) => setSeleccionada(e.target.value)}
      >
        {peliculas.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.titulo}
          </MenuItem>
        ))}
      </TextField>

      {/* Botón para ver detalle */}
      <Button
        fullWidth
        variant="contained"
        onClick={handleBuscar}
        disabled={!seleccionada}
      >
        Ver Detalle
      </Button>

      {/* Mostrar detalle de la película seleccionada */}
      {detalle && (
        <Card sx={{ mt: 2, width: "100%" }}>
          <CardContent>
            <h3>Detalle de la película</h3>
            <p><strong>Título:</strong> {detalle.titulo || "-"}</p>
            <p><strong>Duración:</strong> {detalle.duracion != null ? detalle.duracion + " min" : "-"}</p>
            <p><strong>Fecha de estreno:</strong> {detalle.fecha_estreno || "-"}</p>
            <p>
              <strong>Recaudación:</strong>{" "}
              {detalle.recaudacion != null ? `$${detalle.recaudacion.toLocaleString()}` : "-"}
            </p>
            <p><strong>Saga ID:</strong> {detalle.saga_id || "-"}</p>
          </CardContent>
        </Card>
      )}

      {/* Diálogo de resultado */}
      <DialogoResultado
        {...dialog}
        onClose={() => setDialog({ ...dialog, open: false })}
      />
    </Stack>
  );
}
