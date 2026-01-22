// components/DialogoResultado.jsx
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

/**
 * Componente de diálogo para mostrar mensajes de resultado (éxito o error).
 *
 * @component
 * @param {Object} props
 * @param {boolean} props.open - Indica si el diálogo está abierto
 * @param {function} props.onClose - Función que se ejecuta al cerrar el diálogo
 * @param {string} props.titulo - Título del diálogo
 * @param {string} props.mensaje - Mensaje que se muestra dentro del diálogo
 * @returns {JSX.Element} Diálogo de resultado
 */
export default function DialogoResultado({ open, onClose, titulo, mensaje }) {
  return (
    <Dialog open={open} onClose={onClose}>
      {/* Título del diálogo */}
      <DialogTitle>{titulo}</DialogTitle>

      {/* Contenido del mensaje */}
      <DialogContent>{mensaje}</DialogContent>

      {/* Botón de cierre */}
      <DialogActions>
        <Button onClick={onClose}>Cerrar</Button>
      </DialogActions>
    </Dialog>
  );
}
