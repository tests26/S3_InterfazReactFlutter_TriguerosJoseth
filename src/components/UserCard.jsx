//Componente reutilizable. Tarjeta de usuario. 
// Recibe un objeto con la información del usuario para mostrarlo en pantalla.
export function UserCard({ user }) {
  const { name, username, email, phone, website, company = {} } = user;
  const initials = name.split(" ").slice(0, 2).map(part => part[0]).join("").toUpperCase();

  return (
    <article className="user-card">
      <div className="avatar">{initials}</div>
      <div className="user-main">
        <div className="user-title"><h3>{name}</h3><span>@{username}</span></div>
        <p className="company">{company.name || "Empresa no especificada"}</p>
        <div className="user-details">
          <p><span>✉</span>{email}</p>
          <p><span>☎</span>{phone}</p>
          <p><span>↗</span>{website}</p>
        </div>
      </div>
    </article>
  );
}