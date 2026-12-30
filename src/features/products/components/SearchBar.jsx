import { useNavigate, useSearchParams } from 'react-router-dom';

// Can sit in any header. Sends the shopper to /products?q=...
export default function SearchBar() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';

  function handleSubmit(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get('q').trim();
    navigate(text ? `/products?q=${encodeURIComponent(text)}` : '/products');
  }

  return (
    <form className="pm-search" role="search" onSubmit={handleSubmit}>
      {/* key resets the text when the search changes elsewhere, e.g. the back button */}
      <input key={q} type="search" name="q" defaultValue={q} placeholder="Search products" aria-label="Search products" />
      <button type="submit" className="pm-button">Search</button>
    </form>
  );
}
