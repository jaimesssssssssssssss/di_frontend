// src/components/peliculas/ModificarPelicula.jsx
import { useState, useEffect } from "react";
import { TextField, Button, Stack, MenuItem } from "@mui/material";
import { getPeliculaById, actualizarPelicula } from "../../services/peliculasService";
import { getSagas } from "../../services/sagasService";
import { useLocation } from "react-router-dom";
import DialogoResultado from "./DialogoResultado";

/**
 * Componente para modificar los datos de una película existente.
 * Permite actualizar título, duración, fecha de estreno y saga asociada.
 *
 * @component
 * @returns {JSX.Element} Formulario de modificación de película
 */
export default function ModificarPelicula() {
  const location = useLocation();

  /** Datos de la película pasados por estado de navegación */
  const peliculaState = location.state?.pelicula;

  /** ID de la película extraído de query string si no viene por estado */
  const query = new URLSearchParams(location.search);
  const idFromUrl = query.get("id");

  /** ID final de la película a modificar */
  const id = peliculaState?.id || idFromUrl;

  /** Estado del formulario */
  const [form, setForm] = useState({
    id: "",
    titulo: "",
    duracion: "",
    fecha_estreno: "",
    saga_id: ""
  });

  /** Lista de sagas para el desplegable */
  const [sagas, setSagas] = useState([]);

  /** Estado de carga mientras se obtienen los datos de la película */
  const [loading, setLoading] = useState(true);

  /** Estado del diálogo de resultado */
  const [dialog, setDialog] = useState({ open: false, titulo: "", mensaje: "" });

  /**
   * Carga las sagas disponibles para el desplegable
   */
  useEffect(() => {
    const cargarSagas = async () => {
      try {
        const lista = await getSagas();
        setSagas(lista);
      } catch (error) {
        console.error("Error al cargar sagas:", error);
      }
    };
    cargarSagas();
  }, []);

  /**
   * Carga los datos de la película a modificar
   * Prioriza los datos pasados por estado, si no, obtiene la película por ID
   */
  useEffect(() => {
    const cargarPelicula = async () => {
      if (peliculaState) {
        setForm({
          id: peliculaState.id,
          titulo: peliculaState.titulo || "",
          duracion: peliculaState.duracion || "",
          fecha_estreno: peliculaState.fecha_estreno || "",
          saga_id: peliculaState.saga_id || ""
        });
        setLoading(false);
        return;
      }

      if (!id) return;

      try {
        const res = await getPeliculaById(id);
        if (res && !res.error) {
          setForm({
            id: res.id,
            titulo: res.titulo || "",
            duracion: res.duracion || "",
            fecha_estreno: res.fecha_estreno || "",
            saga_id: res.saga_id || ""
          });
        } else {
          setDialog({ open: true, titulo: "Error", mensaje: "Película no encontrada" });
        }
      } catch (error) {
        setDialog({ open: true, titulo: "Error", mensaje: "Error al cargar la película" });
      } finally {
        setLoading(false);
      }
    };

    cargarPelicula();
  }, [id, peliculaState]);

  /**
   * Actualiza el estado del formulario cuando cambian los inputs
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Envía los datos modificados al backend
   */
  const handleModificar = async () => {
    try {
      const res = await actualizarPelicula(id, form);
      if (res.ok) {
        setDialog({
          open: true,
          titulo: "Éxito",
          mensaje: "Película modificada correctamente."
        });
      } else {
        setDialog({
          open: true,
          titulo: "Error",
          mensaje: "No se pudo modificar la película."
        });
      }
    } catch (error) {
      setDialog({
        open: true,
        titulo: "Error",
        mensaje: "Error al modificar la película."
      });
    }
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "2rem" }}>Cargando película...</p>;

  return (
    <Stack spacing={2} sx={{ maxWidth: 450, margin: "auto", mt: 4 }}>
      <h2 style={{ textAlign: "center" }}>Modificar Película</h2>

      {/* Campo oculto con ID */}
      <input type="hidden" name="id" value={form.id} />

      {/* Título */}
      <TextField
        label="Título"
        name="titulo"
        value={form.titulo}
        onChange={handleChange}
        fullWidth
      />

      {/* Duración */}
      <TextField
        label="Duración (minutos)"
        name="duracion"
        value={form.duracion}
        onChange={handleChange}
        fullWidth
      />

      {/* Fecha de estreno */}
      <TextField
        label="Fecha de estreno"
        type="date"
        name="fecha_estreno"
        value={form.fecha_estreno}
        onChange={handleChange}
        fullWidth
        InputLabelProps={{ shrink: true }}
      />

      {/* Selección de saga */}
      <TextField
        select
        label="Saga"
        name="saga_id"
        value={form.saga_id}
        onChange={handleChange}
        fullWidth
      >
        {sagas.map((s) => (
          <MenuItem key={s.id} value={s.id}>
            {s.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Botón de guardar cambios */}
      <Button variant="contained" onClick={handleModificar} sx={{ mt: 2 }}>
        Guardar cambios
      </Button>

      {/* Diálogo de resultado */}
      <DialogoResultado
        {...dialog}
        onClose={() => setDialog({ ...dialog, open: false })}
      />
    </Stack>
  );
}
