// src/components/ModificarSaga.jsx
import { useState, useEffect } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { useLocation } from "react-router-dom";
import { actualizarSaga } from "../../services/sagasService";
import DialogoResultado from "./DialogoResultado";

/**
 * Componente para modificar los datos de una saga existente.
 * Permite actualizar nombre, descripción y fecha de inicio de la saga.
 *
 * @component
 * @returns {JSX.Element} Formulario de modificación de saga
 */
export default function ModificarSaga() {
  const location = useLocation();

  /** Saga pasada por el estado de navegación */
  const sagaSeleccionada = location.state?.saga;

  /** Estado del formulario */
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    fecha_inicio: ""
  });

  /** Estado del diálogo de resultado */
  const [dialog, setDialog] = useState({ open: false, titulo: "", mensaje: "" });

  /**
   * Inicializa el formulario con los datos de la saga seleccionada
   */
  useEffect(() => {
    if (sagaSeleccionada) {
      setForm({
        nombre: sagaSeleccionada.nombre,
        descripcion: sagaSeleccionada.descripcion,
        fecha_inicio: sagaSeleccionada.fecha_inicio
      });
    }
  }, [sagaSeleccionada]);

  /**
   * Actualiza el estado del formulario cuando cambian los inputs
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Envía los datos modificados al backend para actualizar la saga
   */
  const handleModificar = async () => {
    if (!sagaSeleccionada) return;

    const res = await actualizarSaga(sagaSeleccionada.id, form);
    if (res.ok) {
      setDialog({ open: true, titulo: "Éxito", mensaje: "Saga modificada correctamente." });
    } else {
      setDialog({ open: true, titulo: "Error", mensaje: "No se pudo modificar la saga." });
    }
  };

  return (
    <Stack spacing={2} sx={{ maxWidth: 400, margin: "auto", mt: 4 }}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Modificar Saga</h2>

      {/* Nombre de la saga */}
      <TextField label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} fullWidth />

      {/* Descripción */}
      <TextField label="Descripción" name="descripcion" value={form.descripcion} onChange={handleChange} fullWidth />

      {/* Fecha de inicio */}
      <TextField
        label="Fecha de inicio"
        type="date"
        name="fecha_inicio"
        value={form.fecha_inicio}
        onChange={handleChange}
        fullWidth
        InputLabelProps={{ shrink: true }}
      />

      {/* Botón para guardar cambios */}
      <Button variant="contained" onClick={handleModificar} sx={{ mt: 2 }}>
        Guardar cambios
      </Button>

      {/* Diálogo de resultado */}
      <DialogoResultado {...dialog} onClose={() => setDialog({ ...dialog, open: false })} />
    </Stack>
  );
}
