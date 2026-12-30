import { Link, useSearchParams } from 'react-router-dom';
import { getCategories, getProducts } from '../api/productApi.js';
import CategoryNav from '../components/CategoryNav.jsx';
import Pagination from '../components/Pagination.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductFilters from '../components/ProductFilters.jsx';
import { CardSkeletons, EmptyState, ErrorState } from '../components/States.jsx';
import { useAsync } from '../hooks/useAsync.js';

// Listing, category browsing and search results are one page.
// Every filter lives in the URL, so links, refresh and the back button work.
export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const min = params.get('min') ?? '';
  const max = params.get('max') ?? '';
  const sort = params.get('sort') ?? 'newest';
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);

  const categories = useAsync((signal) => getCategories({ signal }), []);
  const products = useAsync(
    (signal) => getProducts({ search: q, category, minPrice: min, maxPrice: max, sort, page, limit: 12 }, { signal }),
    [q, category, min, max, sort, page]
  );

  // Changing any filter goes back to page 1 unless a page is given.
  function nextParams(changes) {
    const next = new URLSearchParams(params);
    next.delete('page');
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    return next;
  }

  const categoryName = categories.data?.find((c) => c.slug === category)?.name;
  const heading = q ? `Results for “${q}”` : categoryName ?? (category ? 'Products' : 'All products');
  const filtered = q || category || min || max;

  return (
    <div className="pm">
      <title>{heading}</title>

      {categories.status === 'error' ? (
        <p className="pm-notice pm-notice-error" role="alert">
          Categories didn’t load. <button type="button" className="pm-link-button" onClick={categories.reload}>Try again</button>
        </p>
      ) : (
        <CategoryNav
          categories={categories.data ?? []}
          active={category}
          hrefFor={(slug) => `/products?${nextParams({ category: slug })}`}
        />
      )}

      <div className="pm-listing-header">
        <div>
          <h1>{heading}</h1>
          <p aria-live="polite">
            {products.status === 'success' && `${products.data.total} ${products.data.total === 1 ? 'product' : 'products'}`}
            {q && categoryName && ` in ${categoryName}`}
            &nbsp;
          </p>
        </div>
        <ProductFilters minPrice={min} maxPrice={max} sort={sort} onChange={(changes) => setParams(nextParams(changes))} />
      </div>

      {products.status === 'loading' && <CardSkeletons />}
      {products.status === 'error' && (
        <ErrorState title="Products didn’t load" error={products.error} onRetry={products.reload} />
      )}
      {products.status === 'success' && products.data.items.length === 0 && (
        <EmptyState
          title={filtered ? 'No products match' : 'No products yet'}
          action={filtered && <Link className="pm-button" to="/products">Show all products</Link>}
        >
          {filtered ? 'Check the spelling, or remove a filter to see more.' : 'Products appear here once they are added.'}
        </EmptyState>
      )}
      {products.status === 'success' && products.data.items.length > 0 && (
        <>
          <div className="pm-grid">
            {products.data.items.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <Pagination
            page={page}
            totalPages={products.data.totalPages}
            onChange={(next) => {
              setParams(nextParams({ page: String(next) }));
              window.scrollTo(0, 0);
            }}
          />
        </>
      )}
    </div>
  );
}
