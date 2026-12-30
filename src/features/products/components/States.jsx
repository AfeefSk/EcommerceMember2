export function ErrorState({ title, error, onRetry }) {
  return (
    <div className="pm-state" role="alert">
      <h2>{title}</h2>
      <p>{error?.message}</p>
      {onRetry && <button type="button" className="pm-button" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="pm-state">
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </div>
  );
}
