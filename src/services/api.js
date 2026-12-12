//API utilizada
const API_URL = "https://jsonplaceholder.typicode.com";

async function request(endpoint) {
  const resp = await fetch(`${API_URL}${endpoint}`); //Consumo de API
  if (!resp.ok) {
    throw new Error(`Error HTTP ${resp.status}: no se pudo obtener la información.`);
  }
  const data = await resp.json();
  if (!Array.isArray(data)) {
    throw new Error("La respuesta de la API no tiene el formato esperado.");
  }
  return data;
}
//Permite reutilizar las funciones para obtener usuarios y publicaciones
export const getUsers = () => request("/users"); //Información de usuarios
export const getPosts = () => request("/posts"); //Información de publicaciones de los usuarios