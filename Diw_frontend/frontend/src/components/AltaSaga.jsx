// components/sagas/AltaSaga.jsx
import { useState } from "react";
import { crearSaga } from "../../services/sagasService";
import { TextField, Button, Stack } from "@mui/material";
import DialogoResultado from "./DialogoResultado";

/**
 * Componente para crear una nueva saga.
 * Permite introducir el nombre, descripción y fecha de inicio de la saga.
 *
 * @component
 * @returns {JSX.Element} Formulario de alta de saga
 */
export default function AltaSaga() {
  /**
   * Estado del formulario de creación de saga
   * @type {Object}
   * @property {string} nombre - Nombre de la saga
   * @property {string} descripcion - Descripción de la saga
   * @property {string} fecha_inicio - Fecha de inicio de la saga
   * @property {number} activa - Estado activo de la saga (1 = activa)
   */
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    fecha_inicio: "",
    activa: 1
  });

  /**
   * Estado del diálogo de resultado
   * @type {Object}
   * @property {boolean} open - Si el diálogo está abierto
   * @property {string} titulo - Título del diálogo
   * @property {string} mensaje - Mensaje mostrado
   */
  const [dialog, setDialog] = useState({ open: false, titulo: "", mensaje: "" });

  /**
   * Actualiza el estado del formulario cuando cambia un campo
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - Evento de cambio del input
   */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Envía el formulario para crear una nueva saga
   * y muestra un diálogo con el resultado
   */
  const handleSubmit = async () => {
    const res = await crearSaga(form);

    if (res.status === 201 || res.status === 200) {
      setDialog({ open: true, titulo: "Éxito", mensaje: "Saga creada correctamente." });
      // Resetear el formulario
      setForm({ nombre: "", descripcion: "", fecha_inicio: "", activa: 1 });
    } else {
      setDialog({ open: true, titulo: "Error", mensaje: "No se pudo crear la saga." });
    }
  };

  return (
    <Stack spacing={2} sx={{ maxWidth: 400, margin: "auto", mt: 4 }}>
      {/* Título del formulario */}
      <h2>Alta de Saga</h2>

      {/* Campo Nombre */}
      <TextField
        label="Nombre"
        name="nombre"
        value={form.nombre}
        onChange={handleChange}
      />

      {/* Campo Descripción */}
      <TextField
        label="Descripción"
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
      />

      {/* Campo Fecha de Inicio */}
      <TextField
        type="date"
        name="fecha_inicio"
        value={form.fecha_inicio}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
      />

      {/* Botón Crear Saga */}
      <Button variant="contained" onClick={handleSubmit}>
        Crear Saga
      </Button>

      {/* Diálogo de resultado */}
      <DialogoResultado
        {...dialog}
        onClose={() => setDialog({ ...dialog, open: false })}
      />
    </Stack>
  );
}
