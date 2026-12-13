
//importa lo necesario para la navegación y el manejo de estado
import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { getUsers, getPosts } from "./services/api.js";
//importa los componentes de la aplicación
import { UserCard } from "./components/UserCard.jsx";
import { PostCard } from "./components/PostCard.jsx";
import { StatusMessage } from "./components/StatusMessage.jsx";

//Creación del encabezado y opciones de navegación.
function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink className="brand" to="/"><span className="brand-mark">E</span> Explorador</NavLink>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Usuarios</NavLink>
          <NavLink to="/publicaciones">Publicaciones</NavLink>
        </nav>
      </div>
    </header>
  );
}

// Almacena los usuarios y el estado
function UsersPage() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("loading"); 
  const [error, setError] = useState("");

  async function loadUsers() {
    setStatus("loading");
    setError("");
    try {
      const data = await getUsers(); //Espera la respuesta
      setUsers(data); //actualiza la información de los usuarios
      setStatus("success");
    } catch (err) {
      setError(err.message || "No fue posible cargar los usuarios.");
      setStatus("error");
    }
  }
  //Ejecuta la carga de usuarios
  useEffect(() => { loadUsers(); }, []);

  const filteredUsers = useMemo(() => {
    const term = query.trim().toLowerCase();
    return users.filter(({ name = "", email = "", company }) =>
      [name, email, company?.name ?? ""].some(value => value.toLowerCase().includes(term))
    );
  }, [users, query]);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">DATOS DE LA API</p>
        <h1>Usuarios</h1>
        <p>Consulta datos de usuarios.</p>
      </section>
      <section className="content-section">
        <div className="section-heading">
          <div><h2>Directorio de usuarios</h2></div>
          <span className="count">{filteredUsers.length} resultados</span>
        </div>
        <label className="search-wrap">
          <span aria-hidden="true">⌕</span>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nombre, correo o empresa..." aria-label="Buscar usuarios" />
        </label>
        {status === "loading" && <StatusMessage type="loading" message="Cargando usuarios..." />}
        {status === "error" && <StatusMessage type="error" message={error} onRetry={loadUsers} />}
        {status === "success" && filteredUsers.length === 0 && <StatusMessage type="empty" message="No se encontraron usuarios con ese criterio." />}
        {status === "success" && filteredUsers.length > 0 && (
          <div className="card-grid">{filteredUsers.map(user => <UserCard key={user.id} user={user} />)}</div>
        )}
      </section>
    </>
  );
}

//Almacena las publicaciones y el estado
function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState("all");
  const [users, setUsers] = useState([]);

  //Función asincróna para cargar las publicaciones y los usuarios
  async function loadPosts() { 
    setStatus("loading");
    setError("");
    try {
      const [postData, userData] = await Promise.all([getPosts(), getUsers()]);
      setPosts(postData);
      setUsers(userData);
      setStatus("success");
    } catch (err) {
      setError(err.message || "No fue posible cargar las publicaciones.");
      setStatus("error");
    }
  }
  //Ejecuta la carga de publicaciones
  useEffect(() => { loadPosts(); }, []);

  const visiblePosts = useMemo(
    () => selectedUser === "all" ? posts : posts.filter(post => post.userId === Number(selectedUser)),
    [posts, selectedUser]
  );

  return (
    <>
      <section className="hero">
        <p className="eyebrow">CONTENIDO DE LA API</p>
        <h1>Publicaciones</h1>
        <p>Muestra las publicaciones según el usuario seleccionado.</p>
      </section>
      <section className="content-section">
        <div className="section-heading">
          <div><h2>Listado de publicaciones</h2></div>
          <span className="count">{visiblePosts.length} publicaciones</span>
        </div>
        <label className="filter-label">Filtrar por usuario
          <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
            <option value="all">Todos los usuarios</option>
            {users.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
          </select>
        </label>
        {status === "loading" && <StatusMessage type="loading" message="Cargando publicaciones..." />}
        {status === "error" && <StatusMessage type="error" message={error} onRetry={loadPosts} />}
        {status === "success" && visiblePosts.length === 0 && <StatusMessage type="empty" message="No hay publicaciones para este usuario." />}
        {status === "success" && visiblePosts.length > 0 && (
          <div className="post-list">{visiblePosts.map(post => <PostCard key={post.id} post={post} />)}</div>
        )}
      </section>
    </>
  );
}

//Se establecen las rutas de la aplicación
export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<UsersPage />} />    
          <Route path="/publicaciones" element={<PostsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>Curso JavaScript 2026</footer>
    </div>
  );
}