// src/components/AltaPelicula.jsx
import { useState, useEffect } from "react";
import { TextField, Button, Stack, MenuItem } from "@mui/material";
import DialogoResultado from "./DialogoResultado";
import { getSagas } from "../../services/sagasService";
import { crearPelicula } from "../../services/peliculasService";

/**
 * Componente para crear una nueva película.
 * Permite introducir los datos de la película y seleccionar la saga asociada.
 *
 * @component
 * @returns {JSX.Element} Formulario de alta de película
 */
export default function AltaPelicula() {
  /**
   * Estado del formulario de creación de película
   * @type {Object}
   * @property {string} titulo - Título de la película
   * @property {string|number} duracion - Duración en minutos
   * @property {string} fecha_estreno - Fecha de estreno
   * @property {string|number} recaudacion - Recaudación estimada
   * @property {string|number} saga_id - ID de la saga seleccionada
   */
  const [form, setForm] = useState({
    titulo: "",
    duracion: "",
    fecha_estreno: "",
    recaudacion: "",
    saga_id: ""
  });

  /** Estado con la lista de sagas disponibles */
  const [sagas, setSagas] = useState([]);

  /**
   * Estado del diálogo de resultado
   * @type {Object}
   * @property {boolean} open - Si el diálogo está abierto
   * @property {string} titulo - Título del diálogo
   * @property {string} mensaje - Mensaje mostrado
   */
  const [dialog, setDialog] = useState({ open: false, titulo: "", mensaje: "" });

  /**
   * Carga la lista de sagas al montar el componente
   */
  useEffect(() => {
    const cargarSagas = async () => {
      const listaSagas = await getSagas();
      setSagas(listaSagas);
    };
    cargarSagas();
  }, []);

  /**
   * Actualiza el estado del formulario al cambiar un campo
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - Evento de cambio del input
   */
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Envía el formulario para crear una nueva película
   * y muestra un diálogo con el resultado
   */
  const handleCrear = async () => {
    const res = await crearPelicula(form);
    if (res.ok) {
      setDialog({ open: true, titulo: "Éxito", mensaje: "Película creada correctamente." });

      // Resetear el formulario después de crear la película
      setForm({
        titulo: "",
        duracion: "",
        fecha_estreno: "",
        recaudacion: "",
        saga_id: ""
      });
    } else {
      setDialog({ open: true, titulo: "Error", mensaje: "No se pudo crear la película." });
    }
  };

  return (
    <Stack
      spacing={2}
      sx={{
        maxWidth: 400,
        margin: "auto",
        mt: 4,
        alignItems: "center"
      }}
    >
      {/* Título del formulario */}
      <h2>Alta de Película</h2>

      {/* Campo Título */}
      <TextField
        fullWidth
        label="Título"
        name="titulo"
        value={form.titulo}
        onChange={handleChange}
      />

      {/* Campo Duración */}
      <TextField
        fullWidth
        label="Duración"
        name="duracion"
        type="number"
        value={form.duracion}
        onChange={handleChange}
      />

      {/* Campo Fecha de Estreno */}
      <TextField
        fullWidth
        label="Fecha de Estreno"
        name="fecha_estreno"
        type="date"
        value={form.fecha_estreno}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
      />

      {/* Campo Recaudación */}
      <TextField
        fullWidth
        label="Recaudación"
        name="recaudacion"
        type="number"
        value={form.recaudacion}
        onChange={handleChange}
      />

      {/* Desplegable de sagas */}
      <TextField
        select
        fullWidth
        label="Saga"
        name="saga_id"
        value={form.saga_id}
        onChange={handleChange}
      >
        {sagas.map((saga) => (
          <MenuItem key={saga.id} value={saga.id}>
            {saga.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Botón Crear Película */}
      <Button variant="contained" onClick={handleCrear} fullWidth>
        Crear Película
      </Button>

      {/* Diálogo de resultado */}
      <DialogoResultado
        {...dialog}
        onClose={() => setDialog({ ...dialog, open: false })}
      />
    </Stack>
  );
}
