// services/peliculaservice.js
const API_URL = "https://dibackend-production.up.railway.app/api/peliculas";

//const API_URL = import.meta.env.VITE_API_URL;


export async function getPeliculas() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function getPeliculaById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

export async function crearPelicula(pelicula) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pelicula),
  });
  return res;
}

export async function actualizarPelicula(id, pelicula) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pelicula),
  });
  return res;
}

export async function borrarPelicula(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  return res;
}
