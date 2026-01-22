// services/sagasService.js
const API_URL = "https://dibackend-production.up.railway.app/api/sagas";

export async function getSagas() {
  const res = await fetch(API_URL);
  const json = await res.json();
  // Devuelve solo el array de sagas para mapear más fácilmente
  return json.datos || [];
}


export async function getSagaById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

export async function crearSaga(saga) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(saga),
  });
  return res;
}

export async function actualizarSaga(id, saga) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(saga),
  });
  return res;
}

export async function borrarSaga(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res;
}
