// components/BorrarPelicula.jsx
import { useState } from "react";
import DialogoResultado from "./DialogoResultado";
import { TextField, Button, Stack } from "@mui/material";

/**
 * Componente para borrar una película por su ID.
 * Permite introducir el ID de la película y mostrar un diálogo con el resultado.
 *
 * @component
 * @returns {JSX.Element} Formulario para borrar película
 */
export default function BorrarPelicula() {
  /** Estado del ID de la película a eliminar */
  const [id, setId] = useState("");

  /**
   * Estado del diálogo de resultado
   * @type {Object}
   * @property {boolean} open - Si el diálogo está abierto
   * @property {string} titulo - Título del diálogo
   * @property {string} mensaje - Mensaje mostrado
   */
  const [dialog, setDialog] = useState({ open: false, titulo: "", mensaje: "" });

  /**
   * Función que realiza la petición DELETE para borrar la película
   * Muestra un diálogo con el resultado (éxito o error)
   */
  const borrar = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/peliculas/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error();

      setDialog({
        open: true,
        titulo: "Éxito",
        mensaje: "Película eliminada correctamente."
      });
    } catch {
      setDialog({
        open: true,
        titulo: "Error",
        mensaje: "No se pudo borrar la película."
      });
    }
  };

  return (
    <Stack spacing={2} sx={{ maxWidth: 400, margin: "auto", mt: 4 }}>
      {/* Título del formulario */}
      <h2>Borrar Película</h2>

      {/* Campo para introducir el ID */}
      <TextField
        label="ID de Película"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      {/* Botón para borrar la película */}
      <Button variant="contained" color="error" onClick={borrar}>
        Borrar
      </Button>

      {/* Diálogo de resultado */}
      <DialogoResultado
        {...dialog}
        onClose={() => setDialog({ ...dialog, open: false })}
      />
    </Stack>
  );
}
