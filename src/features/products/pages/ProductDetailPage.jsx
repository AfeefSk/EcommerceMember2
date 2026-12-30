import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../api/productApi.js';
import ProductImage from '../components/ProductImage.jsx';
import RatingStars from '../components/RatingStars.jsx';
import { EmptyState, ErrorState } from '../components/States.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { formatPrice, toneClass } from '../utils/format.js';

function Gallery({ product }) {
  const [index, setIndex] = useState(0);
  const tone = toneClass(product.category);
  return (
    <div className="pm-gallery">
      <div className={`pm-gallery-main ${tone}`}>
        <ProductImage src={product.images[index]} alt={product.name} />
      </div>
      {product.images.length > 1 && (
        <div className="pm-gallery-thumbs">
          {product.images.map((src, i) => (
            <button
              key={i}
              type="button"
              className={`pm-thumb ${tone}`}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <ProductImage src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Reviews({ product }) {
  return (
    <section className="pm-reviews">
      <h2>Reviews</h2>
      {product.rating == null ? <p>No reviews yet.</p> : <RatingStars rating={product.rating} count={product.reviewCount} />}
      {product.reviews.length > 0 && (
        <ul>
          {product.reviews.map((review) => (
            <li key={review.id}>
              <strong>{review.author}</strong>
              <RatingStars rating={review.rating} />
              <p>{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// renderActions(product) is the slot for the cart owner's "Add to cart" button.
export default function ProductDetailPage({ renderActions }) {
  const { id } = useParams();
  const { status, data: product, error, reload } = useAsync((signal) => getProduct(id, { signal }), [id]);

  if (status === 'loading') {
    return (
      <div className="pm pm-detail" role="status" aria-label="Loading product">
        <div className="pm-gallery-main pm-skeleton" />
        <div>
          <div className="pm-skeleton pm-skeleton-line" />
          <div className="pm-skeleton pm-skeleton-line pm-short" />
        </div>
      </div>
    );
  }
  if (status === 'error') {
    return (
      <div className="pm">
        {error.status === 404 ? (
          <EmptyState title="Product not found" action={<Link className="pm-button" to="/products">Browse products</Link>}>
            It may have been removed from the store.
          </EmptyState>
        ) : (
          <ErrorState title="This product didn’t load" error={error} onRetry={reload} />
        )}
      </div>
    );
  }

  return (
    <div className="pm">
      <title>{product.name}</title>
      <div className="pm-detail">
        <Gallery key={product.id} product={product} />
        <div className="pm-detail-info">
          {product.category && <Link to={`/products?category=${product.category.slug}`}>{product.category.name}</Link>}
          <h1>{product.name}</h1>
          <RatingStars rating={product.rating} count={product.reviewCount} />
          <p className="pm-detail-price">{formatPrice(product.price)}</p>
          <p className={product.stock > 0 ? 'pm-stock' : 'pm-stock pm-stock-out'}>
            {product.stock === 0 ? 'Out of stock' : product.stock < 10 ? `Only ${product.stock} left` : 'In stock'}
          </p>
          {renderActions?.(product)}
          <div className="pm-description">{product.description}</div>
        </div>
      </div>
      <Reviews product={product} />
    </div>
  );
}
