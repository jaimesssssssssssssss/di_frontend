// src/components/ListadoSagasFiltrado.jsx
import { useState, useEffect } from "react";
import { Card, CardContent, Typography, Stack, Button, TextField } from "@mui/material";
import { getSagas, borrarSaga } from "../../services/sagasService";
import { useNavigate } from "react-router-dom";

/**
 * Componente que muestra un listado de sagas con filtro por fecha de inicio.
 * Permite modificar o eliminar sagas existentes.
 *
 * @component
 * @returns {JSX.Element} Listado filtrado de sagas
 */
export default function ListadoSagasFiltrado() {
  /** Estado con la lista completa de sagas */
  const [sagas, setSagas] = useState([]);

  /** Estado para el filtro de fecha */
  const [filtroFecha, setFiltroFecha] = useState("");

  /** Hook de navegación de react-router */
  const navigate = useNavigate();

  /**
   * Carga las sagas al montar el componente
   */
  useEffect(() => {
    const cargarSagas = async () => {
      try {
        const lista = await getSagas(); // Devuelve array de sagas
        setSagas(lista);
      } catch (error) {
        console.error("Error al cargar sagas:", error);
      }
    };
    cargarSagas();
  }, []);

  /**
   * Función para eliminar una saga
   * @param {number} id - ID de la saga a eliminar
   */
  const handleBorrar = async (id) => {
    if (window.confirm("¿Seguro que quieres borrar esta saga?")) {
      await borrarSaga(id);
      setSagas(sagas.filter((s) => s.id !== id));
    }
  };

  /** Sagas filtradas según la fecha seleccionada */
  const sagasFiltradas = sagas.filter((s) =>
    filtroFecha ? s.fecha_inicio === filtroFecha : true
  );

  return (
    <Stack spacing={2} sx={{ maxWidth: 800, margin: "auto", mt: 4 }}>
      {/* Título centrado */}
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Listado de Sagas Filtrado</h2>

      {/* Filtro por fecha */}
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Filtrar por fecha de inicio"
          type="date"
          value={filtroFecha}
          onChange={(e) => setFiltroFecha(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={() => {}}
        >
          Buscar
        </Button>
      </Stack>

      {/* Listado de sagas filtradas */}
      {sagasFiltradas.length === 0 ? (
        <Typography align="center">No se encontraron sagas.</Typography>
      ) : (
        sagasFiltradas.map((saga) => (
          <Card key={saga.id} variant="outlined">
            <CardContent>
              <Typography variant="h6">{saga.nombre}</Typography>
              <Typography variant="body2">{saga.descripcion}</Typography>
              <Typography variant="body2">
                Fecha de inicio: {new Date(saga.fecha_inicio).toLocaleDateString()}
              </Typography>

              {/* Botones de acción: Modificar y Eliminar */}
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => navigate("/sagas/modificar", { state: { saga } })}
                >
                  Modificar
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => handleBorrar(saga.id)}
                >
                  Eliminar
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
    </Stack>
  );
}
