import { Link, useNavigate, useParams } from 'react-router-dom';
import { createProduct, getCategories, getProduct, updateProduct } from '../api/productApi.js';
import ProductForm from '../components/ProductForm.jsx';
import { EmptyState, ErrorState } from '../components/States.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { emptyProduct, toFormValues } from '../utils/validateProduct.js';

// Used for both /admin/products/new and /admin/products/:id/edit.
export default function AdminProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const heading = id ? 'Edit product' : 'Add product';

  const { status, data, error, reload } = useAsync(
    async (signal) => {
      const [categories, product] = await Promise.all([
        getCategories({ signal }),
        id ? getProduct(id, { signal }) : null,
      ]);
      return { categories, product };
    },
    [id]
  );

  async function handleSubmit(payload) {
    const saved = id ? await updateProduct(id, payload) : await createProduct(payload);
    navigate('/admin/products', { state: { notice: `${saved.name} ${id ? 'saved' : 'added'}.` } });
  }

  return (
    <div className="pm">
      <title>{heading}</title>
      <h1>{heading}</h1>
      {status === 'loading' && (
        <div className="pm-form" role="status" aria-label="Loading form">
          {Array.from({ length: 4 }, (_, i) => <div key={i} className="pm-skeleton pm-skeleton-row" />)}
        </div>
      )}
      {status === 'error' && (error.status === 404 ? (
        <EmptyState title="Product not found" action={<Link className="pm-button" to="/admin/products">Back to products</Link>}>
          It may already have been deleted.
        </EmptyState>
      ) : (
        <ErrorState title="The form didn’t load" error={error} onRetry={reload} />
      ))}
      {status === 'success' && (
        <ProductForm
          key={id ?? 'new'}
          initialValues={data.product ? toFormValues(data.product) : emptyProduct}
          categories={data.categories}
          submitLabel={id ? 'Save changes' : 'Add product'}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
