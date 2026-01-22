// src/components/BuscarSaga.jsx
import { useState, useEffect } from "react";
import { TextField, MenuItem, Stack, Card, CardContent, Typography } from "@mui/material";
import { getSagas } from "../../services/sagasService";

/**
 * Componente para buscar y mostrar detalles de una saga.
 *
 * @component
 * @returns {JSX.Element} Formulario de búsqueda y detalle de saga
 */
export default function BuscarSaga() {
  /** Estado con la lista de sagas cargadas desde el backend */
  const [sagas, setSagas] = useState([]);

  /** Estado con el ID de la saga seleccionada */
  const [selectedSagaId, setSelectedSagaId] = useState("");

  /** Estado con los detalles de la saga seleccionada */
  const [selectedSaga, setSelectedSaga] = useState(null);

  /**
   * Carga las sagas al montar el componente
   * Si ocurre un error, se imprime en consola
   */
  useEffect(() => {
    const cargarSagas = async () => {
      try {
        const listaSagas = await getSagas(); // ya devuelve directamente un array
        setSagas(listaSagas);
      } catch (error) {
        console.error("Error al cargar sagas:", error);
      }
    };
    cargarSagas();
  }, []);

  /**
   * Maneja la selección de una saga del desplegable
   * @param {React.ChangeEvent<HTMLInputElement>} e - Evento de selección
   */
  const handleSelectSaga = (e) => {
    const id = e.target.value;
    setSelectedSagaId(id);
    const saga = sagas.find((s) => s.id === id);
    setSelectedSaga(saga);
  };

  return (
    <Stack
      spacing={2}
      sx={{
        maxWidth: 600,
        margin: "auto",       // centra horizontalmente
        mt: 4,                // separación del navbar
        alignItems: "center"  // centra elementos dentro del Stack
      }}
    >
      {/* Título del formulario */}
      <h2>Buscar Saga</h2>

      {/* Desplegable con todas las sagas */}
      <TextField
        select
        fullWidth
        label="Selecciona una saga"
        value={selectedSagaId}
        onChange={handleSelectSaga}
      >
        {sagas.map((saga) => (
          <MenuItem key={saga.id} value={saga.id}>
            {saga.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Mostrar detalles de la saga seleccionada */}
      {selectedSaga && (
        <Card sx={{ width: "100%" }} variant="outlined">
          <CardContent>
            <Typography variant="h6">{selectedSaga.nombre}</Typography>
            <Typography variant="body2">{selectedSaga.descripcion}</Typography>
            <Typography variant="body2">
              Fecha de inicio: {new Date(selectedSaga.fecha_inicio).toLocaleDateString()}
            </Typography>

            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              Películas de la saga:
            </Typography>
            <Stack spacing={1}>
              {selectedSaga.peliculas.map((pelicula) => (
                <Card key={pelicula.id} variant="outlined" sx={{ p: 1 }}>
                  <Typography variant="subtitle2">{pelicula.titulo}</Typography>
                  <Typography variant="body2">
                    Duración: {pelicula.duracion} min | Estreno: {new Date(pelicula.fecha_estreno).toLocaleDateString()} | Recaudación: ${pelicula.recaudacion.toLocaleString()}
                  </Typography>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
