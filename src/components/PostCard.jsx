//Componente reutilizable. Tarjeta de publicación.
// Recibe un objeto con la información de la publicación.
export function PostCard({ post }) {
  const { title, body, userId } = post;
  return (
    <article className="post-card">
      <div className="post-meta"><span>PUBLICACIÓN #{post.id}</span><span>Usuario {userId}</span></div>
      <h3>{title.charAt(0).toUpperCase() + title.slice(1)}</h3>
      <p>{body.charAt(0).toUpperCase() + body.slice(1)}</p>
    </article>
  );
}