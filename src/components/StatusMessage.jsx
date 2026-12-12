export function StatusMessage({ type, message, onRetry }) {
  return (
    <div className={`status-box ${type}`} role={type === "error" ? "alert" : "status"}>
      <p>{type === "loading" ? "◌" : type === "error" ? "!" : "⌕"} {message}</p>
      {type === "error" && onRetry && <button className="button" onClick={onRetry}>Intentar nuevamente</button>}
    </div>
  );
}