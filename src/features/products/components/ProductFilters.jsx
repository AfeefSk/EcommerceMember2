import { useState } from 'react';

export default function ProductFilters({ minPrice, maxPrice, sort, onChange }) {
  const [error, setError] = useState('');

  function applyPrice(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const min = form.get('min');
    const max = form.get('max');
    if (min && max && Number(min) > Number(max)) {
      setError('The lowest price must be below the highest price.');
      return;
    }
    setError('');
    onChange({ min, max });
  }

  return (
    <div className="pm-filters">
      <form onSubmit={applyPrice} key={`${minPrice}-${maxPrice}`}>
        <span>Price</span>
        <input name="min" type="number" min="0" step="any" placeholder="From" aria-label="Lowest price" defaultValue={minPrice} />
        <input name="max" type="number" min="0" step="any" placeholder="To" aria-label="Highest price" defaultValue={maxPrice} />
        <button type="submit" className="pm-button pm-button-quiet">Apply</button>
        {error && <p className="pm-field-error" role="alert">{error}</p>}
      </form>
      <label>
        Sort by
        <select value={sort} onChange={(e) => onChange({ sort: e.target.value })}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
          <option value="rating">Highest rated</option>
        </select>
      </label>
    </div>
  );
}
