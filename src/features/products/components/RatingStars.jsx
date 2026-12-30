export default function RatingStars({ rating, count }) {
  if (rating == null) return null;
  const label = `Rated ${rating} out of 5${count != null ? ` from ${count} reviews` : ''}`;
  return (
    <span className="pm-rating" role="img" aria-label={label}>
      <span className="pm-stars" style={{ '--fill': `${(rating / 5) * 100}%` }}>★★★★★</span>
      <span>{Number(rating).toFixed(1)}{count != null && ` (${count})`}</span>
    </span>
  );
}
