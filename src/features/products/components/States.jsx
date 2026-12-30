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

export function CardSkeletons({ count = 8 }) {
  return (
    <div className="pm-grid" role="status" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="pm-card" aria-hidden="true">
          <div className="pm-card-image pm-skeleton" />
          <div className="pm-skeleton pm-skeleton-line" />
          <div className="pm-skeleton pm-skeleton-line pm-short" />
        </div>
      ))}
    </div>
  );
}
