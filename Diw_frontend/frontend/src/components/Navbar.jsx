import React, { useState } from "react";
import { AppBar, Toolbar, Button, Menu, MenuItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";

/**
 * Barra de navegación principal de la aplicación.
 * Contiene menús desplegables para Películas y Sagas, así como acceso a la gráfica.
 *
 * @component
 * @returns {JSX.Element} Navbar con menús y enlaces
 */
export default function Navbar() {
  // --- Estado y manejadores del menú Películas ---
  const [anchorPeliculas, setAnchorPeliculas] = useState(null);
  const openPeliculas = Boolean(anchorPeliculas);

  /** Abre el menú de Películas */
  const handleClickPeliculas = (event) => setAnchorPeliculas(event.currentTarget);

  /** Cierra el menú de Películas */
  const handleClosePeliculas = () => setAnchorPeliculas(null);

  // --- Estado y manejadores del menú Sagas ---
  const [anchorSagas, setAnchorSagas] = useState(null);
  const openSagas = Boolean(anchorSagas);

  /** Abre el menú de Sagas */
  const handleClickSagas = (event) => setAnchorSagas(event.currentTarget);

  /** Cierra el menú de Sagas */
  const handleCloseSagas = () => setAnchorSagas(null);

  return (
    <AppBar position="static">
      <Toolbar>
        {/* Título de la aplicación */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Películas & Sagas
        </Typography>

        {/* Menú Películas */}
        <Button color="inherit" onClick={handleClickPeliculas}>
          Películas
        </Button>
        <Menu
          anchorEl={anchorPeliculas}
          open={openPeliculas}
          onClose={handleClosePeliculas}
        >
          <MenuItem component={Link} to="/peliculas/nueva" onClick={handleClosePeliculas}>
            Alta Película
          </MenuItem>
          <MenuItem component={Link} to="/peliculas/buscar" onClick={handleClosePeliculas}>
            Buscar Película
          </MenuItem>
          <MenuItem component={Link} to="/peliculas/listado" onClick={handleClosePeliculas}>
            Listado Películas
          </MenuItem>
          <MenuItem component={Link} to="/peliculas/listadoFiltrado" onClick={handleClosePeliculas}>
            Listado Películas Filtrado
          </MenuItem>
        </Menu>

        {/* Menú Sagas */}
        <Button color="inherit" onClick={handleClickSagas}>
          Sagas
        </Button>
        <Menu
          anchorEl={anchorSagas}
          open={openSagas}
          onClose={handleCloseSagas}
        >
          <MenuItem component={Link} to="/sagas/nueva" onClick={handleCloseSagas}>
            Alta Saga
          </MenuItem>
          <MenuItem component={Link} to="/sagas/buscar" onClick={handleCloseSagas}>
            Buscar Saga
          </MenuItem>
          <MenuItem component={Link} to="/sagas/listado" onClick={handleCloseSagas}>
            Listado Sagas
          </MenuItem>
          <MenuItem component={Link} to="/sagas/listadoFiltrado" onClick={handleCloseSagas}>
            Listado Sagas Filtrado
          </MenuItem>
        </Menu>

        {/* Botón de acceso directo a la gráfica */}
        <Button color="inherit" component={Link} to="/graficas/peliculas-por-saga">
          Gráfica Sagas
        </Button>
      </Toolbar>
    </AppBar>
  );
}
