// src/components/ListadoSagas.jsx
import { useState, useEffect } from "react";
import { Card, CardContent, Typography, Stack, Button } from "@mui/material";
import { getSagas, borrarSaga } from "../../services/sagasService";
import { useNavigate } from "react-router-dom";

/**
 * Componente que muestra un listado de sagas.
 * Permite modificar o eliminar sagas existentes.
 *
 * @component
 * @returns {JSX.Element} Listado de sagas
 */
export default function ListadoSagas() {
  /** Estado con la lista de sagas */
  const [sagas, setSagas] = useState([]);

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

  return (
    <Stack spacing={2} sx={{ maxWidth: 800, margin: "auto", mt: 4 }}>
      {/* Título centrado */}
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Listado de Sagas</h2>

      {/* Listado de sagas */}
      {sagas.length === 0 ? (
        <Typography align="center">No hay sagas registradas.</Typography>
      ) : (
        sagas.map((saga) => (
          <Card key={saga.id} variant="outlined">
            <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <Typography variant="h6">{saga.nombre}</Typography>
                <Typography variant="body2">{saga.descripcion}</Typography>
                <Typography variant="body2">
                  Fecha de inicio: {new Date(saga.fecha_inicio).toLocaleDateString()}
                </Typography>
              </div>

              {/* Botones de acción: Modificar y Eliminar */}
              <div>
                <Button
                  variant="outlined"
                  onClick={() => navigate("/sagas/modificar", { state: { saga } })}
                >
                  Modificar
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => handleBorrar(saga.id)}
                  sx={{ ml: 1 }}
                >
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </Stack>
  );
}
