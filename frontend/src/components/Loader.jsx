export function Loader() {
  return <div className="spinner" />;
}

export function Alert({ type = 'error', children }) {
  return <div className={`alert alert-${type}`}>{children}</div>;
}
