import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";

// Películas
import AltaPelicula from "./components/AltaPelicula";
import BuscarPelicula from "./components/BuscarPelicula";
import ModificarPelicula from "./components/ModificarPelicula";
import ListadoPeliculas from "./components/ListadoPeliculas";
import ListadoPeliculasFiltrado from "./components/ListadoPeliculasFiltrado";

// Sagas
import AltaSaga from "./components/AltaSaga";
import BuscarSaga from "./components/BuscarSaga";
import ModificarSaga from "./components/ModificarSaga";
import ListadoSagas from "./components/ListadoSagas";
import ListadoSagasFiltrado from "./components/ListadoSagasFiltrado";

// Gráficas
import GraficaPeliculasPorSaga from "./components/Graficas/GraficaPeliculasPorSaga";

/**
 * Componente principal de la aplicación.
 * Configura la navegación y rutas usando react-router-dom.
 *
 * Rutas definidas:
 * - "/" → Home
 * - "/peliculas/*" → Alta, Buscar, Modificar, Listado y ListadoFiltrado de Películas
 * - "/sagas/*" → Alta, Buscar, Modificar, Listado y ListadoFiltrado de Sagas
 * - "/graficas/peliculas-por-saga" → Gráfica de películas por saga
 *
 * @component
 * @returns {JSX.Element} Aplicación principal con Navbar y rutas
 */
export default function App() {
  return (
    <>
      {/* Barra de navegación */}
      <Navbar />

      {/* Configuración de rutas */}
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* PELÍCULAS */}
        <Route path="/peliculas/nueva" element={<AltaPelicula />} />
        <Route path="/peliculas/buscar" element={<BuscarPelicula />} />
        <Route path="/peliculas/modificar" element={<ModificarPelicula />} />
        <Route path="/peliculas/listado" element={<ListadoPeliculas />} />
        <Route path="/peliculas/listadoFiltrado" element={<ListadoPeliculasFiltrado />} />

        {/* SAGAS */}
        <Route path="/sagas/nueva" element={<AltaSaga />} />
        <Route path="/sagas/buscar" element={<BuscarSaga />} />
        <Route path="/sagas/modificar" element={<ModificarSaga />} />
        <Route path="/sagas/listado" element={<ListadoSagas />} />
        <Route path="/sagas/listadoFiltrado" element={<ListadoSagasFiltrado />} />

        {/* GRÁFICAS */}
        <Route path="/graficas/peliculas-por-saga" element={<GraficaPeliculasPorSaga />} />
      </Routes>
    </>
  );
}
