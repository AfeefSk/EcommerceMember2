import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/productApi.js';
import DeleteProductDialog from '../components/DeleteProductDialog.jsx';
import Pagination from '../components/Pagination.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { EmptyState, ErrorState } from '../components/States.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { formatPrice, toneClass } from '../utils/format.js';

export default function AdminProductsPage() {
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  // "find" rather than "q" so the shop's header search stays separate.
  const find = params.get('find') ?? '';
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState(location.state?.notice ?? '');

  const { status, data, error, reload } = useAsync(
    (signal) => getProducts({ search: find, page, limit: 10 }, { signal }),
    [find, page]
  );

  const goTo = (nextFind, nextPage) =>
    setParams({ ...(nextFind && { find: nextFind }), ...(nextPage > 1 && { page: String(nextPage) }) });

  function handleDeleted(product) {
    setToDelete(null);
    setNotice(`${product.name} deleted.`);
    if (data.items.length === 1 && page > 1) goTo(find, page - 1);
    else reload();
  }

  return (
    <div className="pm">
      <title>Manage products</title>
      <div className="pm-admin-header">
        <h1>Products</h1>
        <Link to="/admin/products/new" className="pm-button">Add product</Link>
      </div>

      <div role="status">{notice && <p className="pm-notice">{notice}</p>}</div>

      <form
        className="pm-search pm-admin-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          goTo(new FormData(event.currentTarget).get('find').trim(), 1);
        }}
      >
        <input key={find} type="search" name="find" defaultValue={find} placeholder="Find a product" aria-label="Find a product" />
        <button type="submit" className="pm-button pm-button-quiet">Find</button>
      </form>

      {status === 'loading' && (
        <div role="status" aria-label="Loading products">
          {Array.from({ length: 6 }, (_, i) => <div key={i} className="pm-skeleton pm-skeleton-row" />)}
        </div>
      )}
      {status === 'error' && <ErrorState title="Products didn’t load" error={error} onRetry={reload} />}
      {status === 'success' && data.items.length === 0 && (
        find ? (
          <EmptyState title={`Nothing matches “${find}”`} action={<Link className="pm-button" to="/admin/products">Show all products</Link>}>
            Try a shorter or different word.
          </EmptyState>
        ) : (
          <EmptyState title="No products yet" action={<Link className="pm-button" to="/admin/products/new">Add product</Link>}>
            Add the first one to open the store.
          </EmptyState>
        )
      )}
      {status === 'success' && data.items.length > 0 && (
        <>
          <table className="pm-table">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th><span className="pm-sr">Actions</span></th></tr>
            </thead>
            <tbody>
              {data.items.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="pm-table-product">
                      <div className={`pm-thumb ${toneClass(product.category)}`}><ProductImage src={product.images[0]} alt="" /></div>
                      <Link to={`/products/${product.id}`}>{product.name}</Link>
                    </div>
                  </td>
                  <td data-label="Category">{product.category?.name ?? 'None'}</td>
                  <td data-label="Price">{formatPrice(product.price)}</td>
                  <td data-label="Stock">{product.stock === 0 ? <span className="pm-stock-out">Out of stock</span> : product.stock}</td>
                  <td className="pm-table-actions">
                    <Link to={`/admin/products/${product.id}/edit`} aria-label={`Edit ${product.name}`}>Edit</Link>
                    <button type="button" className="pm-link-button pm-danger-text" aria-label={`Delete ${product.name}`} onClick={() => setToDelete(product)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination page={page} totalPages={data.totalPages} onChange={(next) => goTo(find, next)} />
        </>
      )}

      {toDelete && <DeleteProductDialog product={toDelete} onClose={() => setToDelete(null)} onDeleted={handleDeleted} />}
    </div>
  );
}
