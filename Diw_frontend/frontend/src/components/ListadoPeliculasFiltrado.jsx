// src/components/ListadoPeliculasFiltrado.jsx
import { useState, useEffect } from "react";
import { Card, CardContent, Typography, Stack, Button, TextField } from "@mui/material";
import { getPeliculas, borrarPelicula } from "../../services/peliculasService";
import { useNavigate } from "react-router-dom";

/**
 * Componente que muestra un listado de películas con funcionalidad de filtro por título.
 * Permite modificar o eliminar películas filtradas.
 *
 * @component
 * @returns {JSX.Element} Listado de películas filtrable
 */
export default function ListadoPeliculasFiltrado() {
  /** Estado con la lista completa de películas */
  const [peliculas, setPeliculas] = useState([]);

  /** Estado para el filtro de búsqueda por título */
  const [filtro, setFiltro] = useState("");

  /** Hook de navegación de react-router */
  const navigate = useNavigate();

  /**
   * Carga las películas al montar el componente
   */
  useEffect(() => {
    const cargarPeliculas = async () => {
      try {
        const res = await getPeliculas();
        if (res.ok) {
          setPeliculas(res.datos);
        } else {
          console.error("Error al cargar películas:", res.mensaje);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };
    cargarPeliculas();
  }, []);

  /**
   * Función para eliminar una película
   * @param {number} id - ID de la película a eliminar
   */
  const handleBorrar = async (id) => {
    if (window.confirm("¿Seguro que quieres borrar esta película?")) {
      await borrarPelicula(id);
      setPeliculas(peliculas.filter((p) => p.id !== id));
    }
  };

  /** Filtra las películas según el título ingresado */
  const peliculasFiltradas = peliculas.filter((p) =>
    p.titulo.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <Stack spacing={2} sx={{ maxWidth: 800, margin: "auto", mt: 4 }}>
      {/* Título centrado */}
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Listado de Películas Filtrado</h2>

      {/* Campo de filtro por título */}
      <TextField
        label="Filtrar por título"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        fullWidth
      />

      {/* Listado de películas filtradas */}
      {peliculasFiltradas.length === 0 ? (
        <Typography align="center">No se encontraron películas.</Typography>
      ) : (
        peliculasFiltradas.map((pelicula) => (
          <Card key={pelicula.id} variant="outlined">
            <CardContent>
              {/* Información de la película */}
              <Typography variant="h6">{pelicula.titulo}</Typography>
              <Typography variant="body2">
                Duración: {pelicula.duracion} min | Estreno: {new Date(pelicula.fecha_estreno).toLocaleDateString()} | Recaudación: ${pelicula.recaudacion.toLocaleString()}
              </Typography>

              {/* Botones de acción: Modificar y Eliminar */}
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => navigate("/peliculas/modificar", { state: { pelicula } })}
                >
                  Modificar
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => handleBorrar(pelicula.id)}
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
